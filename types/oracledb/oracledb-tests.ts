import * as oracledb from "oracledb";
import "oracledb/plugins/token/endUserSecurityProvider";

import assert from "assert";
import defaultOracledb from "oracledb";

/* eslint-disable @definitelytyped/no-single-element-tuple-type */

const expectType = <T>(value: T): T => value;

/*

TABLE SETUP FOR TESTING:

CREATE TABLE CONNOR_TEST_TABLE (
    TEST VARCHAR2(20) NOT NULL,
    CLOB_COLUMN CLOB
);

*/

const {
    DB_CONNECTION_STRING,
    // DB_MAX_ROWS,
    // DB_PAGE_SIZE,
    DB_PASSWORD,
    // DB_POOL_MAX,
    // DB_POOL_MIN,
    DB_USER,
} = process.env;

const typeCheckConnection = {} as oracledb.Connection;

oracledb.createPool({} as oracledb.PoolAttributes, (...args) => {
    expectType<[oracledb.DBError] | [null, oracledb.Pool]>(args);
});

typeCheckConnection.createLob(oracledb.CLOB, (...args) => {
    expectType<[oracledb.DBError] | [null, oracledb.Lob]>(args);
});

typeCheckConnection.execute("SELECT 1 FROM dual", (...args) => {
    expectType<[oracledb.DBError] | [null, oracledb.Result<unknown>]>(args);
});

typeCheckConnection.commit(error => {
    expectType<oracledb.DBError | null>(error);
});

const initSession = (connection: oracledb.Connection, requestedTag: string, callback: (e: unknown) => void): void => {
    connection.execute(
        `alter session set nls_date_format = 'YYYY-MM-DD' nls_language = AMERICAN`,
        ((...args) => {
            const [error] = args;
            callback(error);
        }) as oracledb.ResultCallback<oracledb.Result<unknown>>,
    );
};

const testBreak = (connection: oracledb.Connection): Promise<void> =>
    new Promise((resolve): void => {
        console.log("Testing connection.execute()...");

        connection.execute(
            `   BEGIN
                        dbms_lock.sleep(:seconds);
                    END;
                `,
            [2],
            (error: oracledb.DBError | null, _result?: oracledb.Result<unknown>): void => {
                if (!error) {
                    throw new Error("Expected error from dbms_lock.sleep");
                }
                // ORA-01013: user requested cancel of current operation
                assert(error.message.includes("ORA-01013"), "message not defined for DB error");
                assert(error.errorNum !== undefined, "errorNum not defined for DB error");
                assert(error.offset !== undefined, "offset not defined for DB error");

                return resolve();
            },
        );

        setTimeout((): void => {
            console.log("Testing connection.execute()...");

            connection.break().then((): void => {});
        }, 1000);
    });

const testGetStatmentInfo = async (connection: oracledb.Connection): Promise<void> => {
    console.log("Testing connection.getStatementInfo()...");

    const info = await connection.getStatementInfo("SELECT 1 FROM CONNOR_TEST_TABLE WHERE SYSDATE > :myDate");

    assert.deepStrictEqual(
        info.metaData[0],
        {
            name: "1",
            dbColumnName: "1",
            fetchType: 2002,
            dbType: oracledb.DB_TYPE_NUMBER,
            nullable: true,
            precision: 0,
            scale: -127,
        },
        "connection.getStatementInfo() has invalid metaData field in its response",
    );

    assert(
        info.bindNames.findIndex(s => s === "MYDATE") >= 0,
        "connection.getStatementInfo() has invalid bindNames field in its response",
    );
    assert(info.statementType === 1, "connection.getStatementInfo() has invalid statementType field in its response");

    return;
};

const testQueryStream = async (connection: oracledb.Connection): Promise<void> =>
    new Promise(resolve => {
        console.log("Testing connection.queryStream()...");

        const stream = connection.queryStream("SELECT 1 FROM DUAL WHERE 10 < :myValue", {
            myValue: {
                dir: oracledb.BIND_IN,
                maxSize: 50,
                type: oracledb.NUMBER,
                val: 20,
            },
            anotherValue: {
                dir: oracledb.BIND_INOUT,
                type: oracledb.DB_TYPE_NCLOB,
            },
        });

        let data = "";

        stream.on("data", chunk => {
            data += chunk;
        });

        stream.on("metadata", metadata => {
            assert.deepStrictEqual(metadata[0], {
                name: "1",
            });
        });

        stream.on("end", () => {
            return resolve(JSON.parse(data));
        });

        stream.on("error", err => {
            throw err;
        });
    });

const createAndPopulateLob = (connection: oracledb.Connection): Promise<oracledb.Lob> =>
    new Promise(resolve => {
        console.log("Testing connection.createLob()...");

        connection.createLob(oracledb.CLOB).then(lob => {
            lob.write("abcdefg", "utf-8", err => {
                if (err) {
                    throw err;
                }

                return resolve(lob);
            });
        });
    });

const testResultSet = async (connection: oracledb.Connection): Promise<void> => {
    console.log("Testing ResultSet...");

    const result = await connection.execute(
        `   SELECT 1 FROM DUAL
            UNION
            SELECT 2 FROM DUAL
            UNION
            SELECT 3 FROM DUAL`,
        {
            test: undefined,
        },
        {
            resultSet: true,
        },
    );

    assert.deepStrictEqual(result.metaData[0], { name: "1" });

    const { resultSet, lastRowid } = result;

    console.log(lastRowid);
    console.log("Testing resultSet.getRow()...");

    const row = await resultSet.getRow();

    assert.deepStrictEqual(row, [1]);

    console.log("Testing resultSet.getRows()...");

    const rows = await resultSet.getRows(1);

    assert.deepStrictEqual(rows, [[2]]);

    console.log("Testing resultSet.close()...");

    await resultSet.close();
};

const runPromiseTests = async (): Promise<void> => {
    try {
        if (typeof DB_USER !== "string") {
            throw new Error("DB_USER must be fined");
        }
        if (typeof DB_PASSWORD !== "string") {
            throw new Error("DB_PASSWORD must be fined");
        }
        if (typeof DB_CONNECTION_STRING !== "string") {
            throw new Error("DB_CONNECTION_STRING must be fined");
        }

        console.log("Testing createPool()...");

        await oracledb.createPool({
            connectString: DB_CONNECTION_STRING,
            // edition: 'myEdition',
            events: true,
            externalAuth: false,
            homogeneous: true,
            password: DB_PASSWORD,
            poolAlias: "myPool",
            poolIncrement: 1,
            poolMax: 5,
            poolMin: 3,
            poolPingInterval: 60,
            poolTimeout: 60,
            queueTimeout: 60000,
            sessionCallback: initSession,
            stmtCacheSize: 5,
            poolPingTimeout: 5000,
            user: DB_USER,
        });

        console.log("Testing getPool()...");

        const pool = oracledb.getPool("myPool");

        console.log("Testing pool.getConnection()...");

        const connection = await pool.getConnection();

        await testBreak(connection);

        // await connection.subscribe('testNotification', {
        //     sql: 'SELECT * FROM CONNOR_TEST_TABLE',
        //     callback: async message => {
        //         assert.strictEqual(message.type, oracledb.SUBSCR_EVENT_TYPE_OBJ_CHANGE);

        //         await connection.unsubscribe('testNotification');
        //     }
        // })

        const lob = "test"; // await createAndPopulateLob(connection);

        console.log("Testing connection.executeMany()...");

        // const results = await connection.executeMany(
        //     `INSERT INTO CONNOR_TEST_TABLE VALUES(
        //         :stringValue,
        //         NULL
        //     )`,
        //     [
        //         {
        //             stringValue: 'test',
        //             // clobValue: lob,
        //         },
        //         {
        //             stringValue: 'test2',
        //             // clobValue: lob,
        //         },
        //     ],
        //     {
        //         autoCommit: false,
        //         batchErrors: false,
        //         bindDefs: {
        //             stringValue: {
        //                 dir: oracledb.BIND_IN,
        //                 maxSize: 50,
        //                 type: oracledb.STRING,
        //             },
        //             // clobValue: {
        //             //     maxSize: 10,
        //             //     dir: oracledb.BIND_IN,
        //             //     type: oracledb.CLOB,
        //             // }
        //         },
        //         dmlRowCounts: false,
        //     },
        // );

        console.log("Testing lob.close()...");

        // await lob.close();

        console.log("Testing connection.commit()...");

        await connection.commit();

        console.log("Testing connection.changePassword()...");

        await connection.changePassword(DB_USER, DB_PASSWORD, DB_PASSWORD);

        await testGetStatmentInfo(connection);

        await testQueryStream(connection);

        console.log("Testing connection.ping()...");

        await connection.ping();

        console.log("Testing connection.rollback()...");

        await connection.rollback();

        await testResultSet(connection);

        console.log("Testing connection.close()...");

        await connection.close({ drop: true });

        console.log("Testing pool.close()...");

        await pool.close(5);
    } catch (err: any) {
        console.log(err.message);
    }
};

interface One {
    one: string;
}

const dbObjectTests = async () => {
    const conn = await oracledb.getConnection();

    interface Test {
        COLUMN1: string;
        COLUMN2: string;
    }

    const TestClass = await conn.getDbObjectClass<Test>("test");

    const test1 = new TestClass({
        COLUMN1: "1234",
        COLUMN2: "1234",
    });
    test1.COLUMN1 = "1234";

    TestClass.prototype;

    interface Geom {
        SDO_GTYPE: number;
        SDO_SRID: string | null;
        SDO_POINT: string | null;
        SDO_ELEM_INFO: number[];
        SDO_ORDINATES: number[];
    }

    const GeomType = await conn.getDbObjectClass<Geom>("MDSYS.SDO_GEOMETRY");
    console.log(GeomType.prototype);

    const geom = new GeomType();

    geom.SDO_GTYPE = 2003;

    geom.SDO_GTYPE = 2003;
    geom.SDO_SRID = null;
    geom.SDO_POINT = null;
    geom.SDO_ELEM_INFO = [1, 1003, 3];
    geom.SDO_ORDINATES = [1, 1, 5, 7];

    geom.getKeys().find(e => e === "SDO_ELEM_INFO");

    await conn.execute(`INSERT INTO testgeometry (id, geometry) VALUES (:id, :g)`, { id: 1, g: geom });

    await conn.execute(`INSERT INTO testgeometry (id, geometry) VALUES (:id, :g)`, {
        id: 1,
        g: {
            type: "MDSYS.SDO_GEOMETRY",
            val: {
                SDO_GTYPE: 2003,
                SDO_SRID: null,
                SDO_POINT: null,
                SDO_ELEM_INFO: [1, 1003, 3],
                SDO_ORDINATES: [1, 1, 5, 7],
            },
        },
    });

    interface OutGeom {
        SDO_GTYPE: number;
        SDO_SRID: string | null;
        SDO_POINT: string | null;
        SDO_ELEM_INFO: oracledb.DBObject_OUT<number>;
        SDO_ORDINATES: oracledb.DBObject_OUT<number>;
    }

    const result = await conn.execute<Array<oracledb.DBObject_OUT<OutGeom>>>(
        `SELECT geometry FROM testgeometry WHERE id = 1`,
    );
    const o = result.rows[0][0];
    console.log(o.isCollection);
    o.getKeys();
    o.SDO_ELEM_INFO.getKeys();
    console.log(o.SDO_ELEM_INFO.isCollection);
    console.log(o.SDO_ELEM_INFO.getKeys().find(e => typeof e === "number"));
    console.log(o.getValues()[0].SDO_ELEM_INFO);
};

const version4Tests = async () => {
    console.log(oracledb.OUT_FORMAT_ARRAY, oracledb.OUT_FORMAT_OBJECT);

    const pool = await oracledb.createPool({});

    const connection = await pool.getConnection();

    const implicitResults = (await connection.execute<One>("SELECT 1 FROM DUAL"))
        .implicitResults as Array<oracledb.ResultSet<One>>;

    (await implicitResults[0].getRow()).one;

    await implicitResults[0].close();

    const implicitResults2 = (await connection.execute<One>("SELECT 1 FROM DUAL")).implicitResults as One[][];

    const results = implicitResults2[0][0];

    console.log(results.one);

    const GeomType = await connection.getDbObjectClass("MDSYS.SDO_GEOMETRY");

    const geom = new GeomType({
        SDO_GTYPE: 2003,
        SDO_SRID: null,
        SDO_POINT: null,
        SDO_ELEM_INFO: [1, 1003, 3],
        SDO_ORDINATES: [1, 1, 5, 7],
    });

    geom.attributes = {
        STREET_NUMBER: { type: 2, typeName: "NUMBER" },
        LOCATION: {
            type: 2023,
            typeName: "MDSYS.SDO_POINT_TYPE",
            typeClass: GeomType,
        },
    };

    new geom.attributes.test.typeClass({});

    await connection.execute(`INSERT INTO testgeometry (id, geometry) VALUES (:id, :g)`, { id: 1, g: geom });

    const sub = await connection.subscribe("test", {
        sql: "test",
        callback: message => {
            console.log(message.queueName);
            console.log(message.regId);
            for (const query of message.queries ?? []) {
                for (const table of query.tables ?? []) {
                    console.log(table.name);
                    for (const row of table.rows ?? []) {
                        console.log(row.operation);
                        console.log(row.rowid);
                    }
                }
            }
        },
    });

    expectType<number | undefined>(sub.regId);
    console.log(sub.regId);

    const queue = await connection.getQueue("test", {
        payloadType: "test",
    });

    const { name, deqOptions, enqOptions, payloadType, payloadTypeClass, payloadTypeName } = queue;

    const { condition, consumerName, correlation, mode, msgId, navigation, transformation, visibility, wait } =
        deqOptions;

    const messages = await queue.deqMany(5);

    const lob = await connection.createLob(oracledb.CLOB);

    await lob.getData();

    const plsql = `
    DECLARE
        c1 SYS_REFCURSOR;
        c2 SYS_REFCURSOR;
    BEGIN
        OPEN c1 FOR SELECT city, postal_code
                    FROM locations
                    WHERE location_id < 1200;
        DBMS_SQL.RETURN_RESULT(c1);

        OPEN C2 FOR SELECT job_id, employee_id, last_name
                    FROM employees
                    WHERE employee_id < 103;
        DBMS_SQL.RETURN_RESULT(c2);
    END;`;

    let result = await connection.execute(plsql);
    console.log(result.implicitResults);

    result = await connection.execute(plsql, [], { resultSet: true });

    for (let i = 0; i < result.implicitResults.length; i++) {
        console.log(" Implicit Result Set", i + 1);
        const rs = result.implicitResults[i] as oracledb.ResultSet<One>; // get the next ResultSet
        let row;
        while ((row = await rs.getRow())) {
            console.log("  ", row);
        }

        await rs.close();
    }

    const queueName = "DEMO_RAW_QUEUE";
    const queue2 = await connection.getQueue(queueName);
    await queue2.enqOne("This is my message");
    await connection.commit();

    const queueName3 = "DEMO_RAW_QUEUE";
    const queue3 = await connection.getQueue(queueName3);
    const msg = await queue3.deqOne();
    await connection.commit();
    console.log(msg.payload.toString());

    const message = new queue.payloadTypeClass({
        NAME: "scott",
        ADDRESS: "The Kennel",
    });
    await queue.enqOne(message);
    await connection.commit();

    const queue5 = await connection.getQueue(queueName, { payloadType: "DEMOQUEUE.USER_ADDRESS_TYPE" });
    const msg5 = await queue.deqOne();
    await connection.commit();
};

const aqTests = async () => {
    const c = await oracledb.getConnection();

    interface QueueItem {
        test: string;
        connor: boolean;
        test2: number;
    }

    const MyClass = await c.getDbObjectClass<QueueItem>("test");
    const q = await c.getQueue<QueueItem>("test");

    q.enqOne("test");
    q.enqOne(new Buffer("test"));
    q.enqOne(new MyClass());

    const msg = await q.deqOne();
    msg.payload;
};

export const thinTests = async () => {
    const c = await oracledb.getConnection();

    const thin = oracledb.thin;

    assert(thin);
};

interface MyTableRow {
    firstColumn: string;
    secondColumn: number;
}

const testGenerics = async () => {
    const connection = await oracledb.getConnection({
        user: "test",
    });

    const result = await connection.execute<MyTableRow>("SELECT 1 FROM DUAL");

    console.log(result.rows[0].firstColumn);
    console.log(result.rows[0].secondColumn);

    const result2 = await connection.execute<{ test: string }>(" BEGIN DO_SOMETHING END;", {
        test: {
            dir: oracledb.BIND_OUT,
            val: "something",
        },
    });

    console.log(result2.outBinds.test);

    const sql = `SELECT FIRST_COLUMN, SECOND_COLUMN FROM SOMEWHERE`;

    const result3 = await connection.executeMany<MyTableRow>(sql, 5);

    console.log(result3.outBinds[0].firstColumn);
};

export const testQueryStreamGenerics = (connection: oracledb.Connection): void => {
    interface MyStream {
        streamTest: string;
    }

    const stream = connection.queryStream<MyStream>("SELECT 1 FROM DUAL WHERE 10 < :myValue", {
        myValue: {
            dir: oracledb.BIND_IN,
            maxSize: 50,
            type: oracledb.NUMBER,
            val: 20,
        },
        anotherValue: {
            dir: oracledb.BIND_INOUT,
            type: oracledb.DB_TYPE_NCLOB,
        },
    });

    stream.on("data", data => {
        console.log(data);
    });

    stream.on("metadata", metadata => {
        const streamClass = metadata[0].dbTypeClass;

        const streamClassInstance = new streamClass({
            streamTest: "success",
        });
    });
};

const test4point1 = async (): Promise<void> => {
    defaultOracledb.poolMaxPerShard = 45;

    await oracledb.createPool({
        poolMaxPerShard: 5,
    });

    const connection = await oracledb.getConnection({
        shardingKey: ["TEST", 1234, new Date(), new Buffer("1234")],
        superShardingKey: ["TEST", 1234, new Date(), new Buffer("1234")],
    });

    connection.clientInfo = "12345";
    connection.dbOp = "12345";
};

export const v5Tests = async (): Promise<void> => {
    console.log(oracledb.SYSPRELIM);
    defaultOracledb.queueRequests = 0;
    defaultOracledb.prefetchRows = 5;
    defaultOracledb.queueMax = 0;
    defaultOracledb.createPool({
        queueRequests: 0,
        queueMax: 5,
    });
    defaultOracledb.initOracleClient({
        configDir: "",
        driverName: "",
        errorUrl: "",
        libDir: "",
    });

    const creds = {
        user: "test",
        password: "test",
        connectionString: "test",
        externalAuth: true,
    };

    await defaultOracledb.startup(creds);

    await defaultOracledb.startup(creds, {
        force: true,
        restrict: true,
        pfile: "",
    });

    await defaultOracledb.shutdown(creds, defaultOracledb.SHUTDOWN_MODE_ABORT);

    const conn = await defaultOracledb.getConnection();

    await conn.startup({
        force: true,
        restrict: true,
        pfile: "",
    });

    await conn.shutdown(defaultOracledb.SHUTDOWN_MODE_ABORT);

    await conn.execute(
        "",
        {},
        {
            prefetchRows: 5,
        },
    );
};

export const v5point1Tests = (): void => {
    console.log(defaultOracledb.DB_TYPE_JSON);
    defaultOracledb.dbObjectAsPojo = true;
};

export const fetchAsBufferTests = (): void => {
    defaultOracledb.fetchAsBuffer = [oracledb.BLOB];
    // @ts-expect-error
    defaultOracledb.fetchAsBuffer = [{}];
    // @ts-expect-error
    defaultOracledb.fetchAsBuffer = [oracledb.DATE];
};

export const fetchAsStringTests = (): void => {
    defaultOracledb.fetchAsString = [oracledb.DATE, oracledb.NUMBER, oracledb.BUFFER, oracledb.CLOB, oracledb.NCLOB];
    // @ts-expect-error
    defaultOracledb.fetchAsString = [{}];
    // @ts-expect-error
    defaultOracledb.fetchAsString = [oracledb.STRING];
};

export const version6Tests = async (): Promise<void> => {
    const connection = await oracledb.getConnection({
        user: "test",
    });

    const lob = await connection.createLob(oracledb.CLOB);
    const offset = 1, len = 100;
    await lob.getData(offset);
    await lob.getData(offset + 3, len);

    console.log(defaultOracledb.DB_TYPE_VECTOR);
    console.log(defaultOracledb.JsonId);
    console.log(defaultOracledb.traceHandler.TraceHandlerBase);
    console.log(defaultOracledb.traceHandler.setTraceInstance());
    console.log(defaultOracledb.traceHandler.getTraceInstance());
    console.log(defaultOracledb.traceHandler.isEnabled());

    // pass random 12 byte value to JsonId which is generated
    // by DB for SODA document.
    const key = new oracledb.JsonId([102, 241, 117, 85, 174, 103, 204, 25, 15, 172, 252, 47]);
    console.log(key.toJSON()); // 66f17555ae67cc190facfc2f

    console.log("Testing createPool() with privilege parameter applicable for Thin mode...");

    await oracledb.createPool({
        connectString: DB_CONNECTION_STRING,
        privilege: oracledb.SYSDBA,
        homogeneous: true,
        password: DB_PASSWORD,
        poolIncrement: 1,
        poolMax: 5,
        poolMin: 3,
        poolPingInterval: 60,
        poolTimeout: 60,
        queueTimeout: 60000,
        user: DB_USER,
    });
};

export const version6_6Tests = async (): Promise<void> => {
    await oracledb.getConnection({
        externalAuth: true,
        walletContent: "",
    });
    await oracledb.createPool({
        externalAuth: true,
        walletContent: "",
    });
};

export const version6_7Tests = async (): Promise<void> => {
    const s1: string[] = await oracledb.getNetworkServiceNames();
    const s2: string[] = await oracledb.getNetworkServiceNames("/tnsnames.ora");

    defaultOracledb.machine = "test";
    defaultOracledb.osUser = "test";
    defaultOracledb.program = "test";
    defaultOracledb.terminal = "test";
    defaultOracledb.driverName = "test";

    await oracledb.getConnection({
        user: "test",
        machine: "test",
        osUser: "test",
        program: "test",
        terminal: "test",
        driverName: "test",
    });

    await oracledb.createPool({
        connectString: DB_CONNECTION_STRING,
        privilege: oracledb.SYSDBA,
        homogeneous: true,
        password: DB_PASSWORD,
        poolIncrement: 1,
        poolMax: 5,
        poolMin: 3,
        poolPingInterval: 60,
        poolTimeout: 60,
        queueTimeout: 60000,
        user: DB_USER,
        machine: "test",
        osUser: "test",
        program: "test",
        terminal: "test",
        driverName: "test",
    });
};

export const version6point8Tests = async (): Promise<void> => {
    console.log("Testing Vector constants...");
    console.log(defaultOracledb.VECTOR_FORMAT_BINARY);
    console.log(defaultOracledb.VECTOR_FORMAT_FLOAT32);
    console.log(defaultOracledb.VECTOR_FORMAT_FLOAT64);
    console.log(defaultOracledb.VECTOR_FORMAT_INT8);
    console.log("Testing IntervalYM...");
    const intervalYM = new oracledb.IntervalYM();
    console.log(intervalYM.years);
    console.log(intervalYM.months);
    console.log("Testing IntervalDS...");
    const intervalDS = new oracledb.IntervalDS();
    console.log(intervalDS.days);
    console.log(intervalDS.hours);
    console.log(intervalDS.minutes);
    console.log(intervalDS.seconds);
    console.log(intervalDS.fseconds);
    console.log("Testing Sparse vector...");
    const vec = new oracledb.SparseVector<Float32Array>([0, 0.2, 0, 1.5]);
    const values = vec.values;
    const dense = vec.dense();
    console.log("Testing oracledb settable properties...");
    defaultOracledb.driverName = "ndb-thin";
    defaultOracledb.machine = "my-machine";
    defaultOracledb.osUser = "default-user";
    defaultOracledb.program = "testPgm";
    defaultOracledb.terminal = "testTerminal";
};

export const version6_9Tests = async (): Promise<void> => {
    const connection = await oracledb.getConnection({
        user: "test",
        appContext: [
            ["TEST_CONTEXT", "testAttr", "testValue"],
        ],
    });

    const txnId = "testId";
    const id1 = await connection.beginSessionlessTransaction({
        transactionId: txnId,
        timeout: 2,
        deferRoundTrip: true,
    });
    console.log(id1.length);
    await connection.execute("INSERT INTO TEST VALUES(1)", {}, { suspendOnSuccess: true });
    await connection.suspendSessionlessTransaction().then();
    const id2 = await connection.resumeSessionlessTransaction(txnId, { deferRoundTrip: false });
    console.log(id2.length);
    console.log(connection.ltxid);

    await oracledb.createPool({
        connectString: DB_CONNECTION_STRING,
        password: DB_PASSWORD,
        maxLifetimeSession: 2,
        user: DB_USER,
    });

    interface QueueItem {
        test: string;
        connor: boolean;
        test2: number;
    }

    const q = await connection.getQueue<QueueItem>("test");

    q.enqOne("test");
    const msg = await q.deqOne();
    console.log(msg.enqTime);
};

export const version6_10Tests = async (): Promise<void> => {
    const connection = await oracledb.getConnection({
        user: "test",
    });
    const queue = await connection.getQueue("test", {
        payloadType: "test",
    });

    const { name, deqOptions, enqOptions, payloadType, payloadTypeClass, payloadTypeName } = queue;

    const {
        condition,
        consumerName,
        correlation,
        deliveryMode,
        mode,
        msgId,
        navigation,
        transformation,
        visibility,
        wait,
    } = deqOptions;

    const messages = await queue.deqMany(5);
};

export const version7Tests = async (): Promise<void> => {
    defaultOracledb.thickModeDSNPassthrough = false;
    expectType<boolean>(defaultOracledb.thickModeDSNPassthrough);
    expectType<string>(defaultOracledb.enquoteLiteral("O'Reilly"));
    expectType<string>(defaultOracledb.enquoteName("Department_Name"));
    expectType<string>(defaultOracledb.enquoteName("Department_Name", false));
    expectType<boolean>(defaultOracledb.isSimpleSqlName("employee_id"));
    expectType<boolean>(defaultOracledb.isQualifiedSqlName("HR.employees@db1"));
    // @ts-expect-error
    defaultOracledb.enquoteLiteral(123);
    // @ts-expect-error
    defaultOracledb.enquoteName("abc", "no");
    // @ts-expect-error
    defaultOracledb.isSimpleSqlName(true);
    // @ts-expect-error
    defaultOracledb.isQualifiedSqlName();

    const connection = await oracledb.getConnection({
        user: "test",
    });
    expectType<() => Promise<void>>(connection[Symbol.asyncDispose]);

    const pool = await oracledb.createPool({});
    expectType<() => Promise<void>>(pool[Symbol.asyncDispose]);

    const resultSetResult = await connection.execute("SELECT 1 FROM dual", [], { resultSet: true });
    expectType<() => Promise<void>>(resultSetResult.resultSet![Symbol.asyncDispose]);

    await using disposablePool = await oracledb.createPool({});
    await using disposableConnection = await disposablePool.getConnection();

    const disposableResult = await disposableConnection.execute("SELECT 1 FROM dual", [], { resultSet: true });
    await using disposableResultSet = disposableResult.resultSet!;

    class PoolTraceHandler extends oracledb.traceHandler.TraceHandlerBase {
        // some representative methods for testing,
        // others can be similarly tested.
        override onPoolAcquire(pool: oracledb.Pool): void {
            expectType<oracledb.Pool>(pool);
        }
        override onPoolWait(pool: oracledb.Pool): void {
            expectType<oracledb.Pool>(pool);
        }
        override onPoolConnectionMiss(pool: oracledb.Pool): void {
            expectType<oracledb.Pool>(pool);
        }
    }

    defaultOracledb.traceHandler.setTraceInstance(new PoolTraceHandler());
    expectType<oracledb.TraceHandlerBase | undefined>(defaultOracledb.traceHandler.getTraceInstance());

    // negative test
    class InvalidPoolTraceHandler extends oracledb.traceHandler.TraceHandlerBase {
        // @ts-expect-error
        override onPoolClose(pool: string): void {}
    }

    expectType<string | undefined>(connection.pdbName);
    expectType<string | undefined>(connection.dbUniqueName);

    const appCtx: oracledb.AppContextKeyValue[] = [
        { traceCtx: "12" },
        { version: "1" },
    ];
    connection.appContext("CLIENTCONTEXT", appCtx);
    connection.clearAppContext("CLIENTCONTEXT");
    // @ts-expect-error
    connection.appContext("CLIENTCONTEXT", [{ traceCtx: 12 }]);

    // valid: IAM end-user token mode
    const endUserSecurityContext = new oracledb.EndUserSecurityContext({
        databaseAccessToken: "db-access-token",
        endUserToken: "end-user-token",
        dataRoles: ["ANALYST_ROLE"],
        attributes: {
            department: "sales",
        },
    });
    connection.setEndUserSecurityContext(endUserSecurityContext);
    connection.clearEndUserSecurityContext();

    // valid: database local user mode
    const endUserSecurityContextByName = new oracledb.EndUserSecurityContext({
        databaseAccessToken: "db-access-token",
        endUserName: "APP_USER",
        key: "ctx-key",
    });
    connection.setEndUserSecurityContext(endUserSecurityContextByName);

    // @ts-expect-error databaseAccessToken is required
    new oracledb.EndUserSecurityContext({
        endUserToken: "end-user-token",
    });
    // valid: direct application logon
    new oracledb.EndUserSecurityContext({
        databaseAccessToken: "db-access-token",
        dataRoles: ["APP_ROLE"],
        attributes: { application: "payroll", regions: ["us", "uk"] },
    });

    // valid: database local user mode without a key (optional since 7.0.1)
    new oracledb.EndUserSecurityContext({
        databaseAccessToken: "db-access-token",
        endUserName: "APP_USER",
    });

    // @ts-expect-error endUserToken and endUserName are mutually exclusive
    new oracledb.EndUserSecurityContext({
        databaseAccessToken: "db-access-token",
        endUserToken: "end-user-token",
        endUserName: "APP_USER",
        key: "ctx-key",
    });
    // @ts-expect-error key should not be set with endUserToken
    new oracledb.EndUserSecurityContext({
        databaseAccessToken: "db-access-token",
        endUserToken: "end-user-token",
        key: "ctx-key",
    });

    const columns: oracledb.DirectPathLoadColumns = ["ID", "NAME"];
    const data: oracledb.DirectPathLoadData = [
        [1, "first"],
        [2, "second"],
    ];
    await connection.directPathLoad("TEST_SCHEMA", "TEST_TABLE", columns, data);
    connection.directPathLoad("TEST_SCHEMA", "TEST_TABLE", columns, data, error => {
        expectType<oracledb.DBError | null>(error);
    });

    const lob = await connection.createLob(oracledb.CLOB);
    await lob.trim();
    await lob.trim(10);
    lob.trim(error => {
        expectType<oracledb.DBError | null>(error);
    });
    lob.trim(10, error => {
        expectType<oracledb.DBError | null>(error);
    });

    const pipeline = new oracledb.Pipeline();
    pipeline.addExecute("insert into test_table values (:1)", [1]);
    pipeline.addExecuteMany("insert into test_table values (:1)", [[1], [2]]);
    pipeline.addFetchAll("select * from test_table", [], { outFormat: oracledb.OUT_FORMAT_OBJECT }, 50, true);
    pipeline.addFetchMany("select * from test_table", [], { outFormat: oracledb.OUT_FORMAT_OBJECT }, 10, false);
    pipeline.addFetchOne(
        "select * from test_table where id = :1",
        [1],
        { outFormat: oracledb.OUT_FORMAT_OBJECT },
        false,
    );
    pipeline.addCommit();

    const pipelineResults = await connection.runPipeline(pipeline, true);
    expectType<oracledb.PipelineOperationResult[]>(pipelineResults);
    connection.runPipeline(pipeline, (...args) => {
        expectType<[oracledb.DBError] | [null, oracledb.PipelineOperationResult[]]>(args);
    });
    connection.runPipeline(pipeline, true, (...args) => {
        expectType<[oracledb.DBError] | [null, oracledb.PipelineOperationResult[]]>(args);
    });
};

export const version26SecurityTests = async (): Promise<void> => {
    const connection = await oracledb.getConnection({ user: "test" });
    const provider = oracledb.getSecurityContextProvider();
    expectType<oracledb.SecurityContextProvider>(provider);
    expectType<oracledb.SecurityContextMetadata | null>(provider.getCurrentContext());
    expectType<number>(provider.runWithContext({ endUserName: "APP_USER" }, (value: number) => value, 42));
    expectType<Promise<number>>(provider.runWithContext({}, async (value: number) => value, 42));
    // @ts-expect-error callback arguments must match the callback parameter types
    provider.runWithContext({}, (value: number) => value, "42");
    const row = await provider.runWithContext(
        { endUserToken: "user-token", dataRoles: ["READER"] },
        () => connection.execute<{ ID: number }>("select id from test_table"),
    );
    expectType<oracledb.Result<{ ID: number }>>(row);
    provider.runWithContext({ endUserName: "APP_USER", key: "request-1" }, () => connection.commit());
    provider.runWithContext({ dataRoles: ["APP_ROLE"] }, () => connection.commit());
    // @ts-expect-error end-user token and name cannot be combined
    provider.runWithContext({ endUserToken: "token", endUserName: "APP_USER" }, () => connection.commit());
    // @ts-expect-error key cannot be combined with an end-user token
    provider.runWithContext({ endUserToken: "token", key: "request-1" }, () => connection.commit());

    await oracledb.createPool({
        endUserSecParams: {
            spiType: "azure",
            authFlow: "onBehalfOf",
            contextResolution: "operation",
            clientId: "client-id",
            clientSecret: "secret",
            authority: "https://login.microsoftonline.com/tenant",
            scopes: ["database/.default"],
        },
    });
    await oracledb.getConnection({
        endUserSecParams: { spiType: "oci", authFlow: "app", authType: "resourcePrincipal" },
    });
    await oracledb.getConnection({ externalAuth: true, tokenAuthConfigOci: { authType: "resourcePrincipal" } });
    await oracledb.createPool({ externalAuth: true, tokenAuthConfigOci: { authType: "resourcePrincipal" } });
    const azureConfig: oracledb.TokenAuthConfigAzure = {
        authType: "azureServicePrincipal",
        authority: "https://login.microsoftonline.com/tenant",
        clientId: "client-id",
        clientSecret: "secret",
        scopes: ["database/.default"],
    };
    await oracledb.getConnection({ externalAuth: true, tokenAuthConfigAzure: azureConfig });
    await oracledb.createPool({
        externalAuth: true,
        tokenAuthConfigAzure: { ...azureConfig, scopes: "database/.default" },
    });
    // @ts-expect-error Azure scopes must be a string or array of strings
    azureConfig.scopes = [42];
};

export const version26point1Tests = async (lob: oracledb.Lob): Promise<void> => {
    expectType<Promise<void>>(lob.setData("replacement"));
    expectType<Promise<void>>(lob.setData(Buffer.from("replacement")));
    lob.setData("", error => {
        expectType<oracledb.DBError | null>(error);
    });
    lob.setData(Buffer.alloc(0), error => {
        expectType<oracledb.DBError | null>(error);
    });

    expectType<Promise<void>>(lob.writeData("text"));
    expectType<Promise<void>>(lob.writeData(Buffer.from("bytes")));
    expectType<Promise<void>>(lob.writeData("text", 5));
    expectType<Promise<void>>(lob.writeData(Buffer.from("bytes"), 5));
    expectType<Promise<void>>(lob.writeData("text", undefined));
    lob.writeData("text", error => {
        expectType<oracledb.DBError | null>(error);
    });
    lob.writeData(Buffer.from("bytes"), error => {
        expectType<oracledb.DBError | null>(error);
    });
    lob.writeData("text", 5, error => {
        expectType<oracledb.DBError | null>(error);
    });
    lob.writeData(Buffer.from("bytes"), 5, error => {
        expectType<oracledb.DBError | null>(error);
    });
    // @ts-expect-error data is required
    lob.setData();
    // @ts-expect-error LOB data must be a string or Buffer
    lob.setData(new Uint8Array(4));
    // @ts-expect-error setData does not accept an offset
    lob.setData("text", 5);
    // @ts-expect-error data is required
    lob.writeData();
    // @ts-expect-error LOB data must be a string or Buffer
    lob.writeData(42);
    // @ts-expect-error offset must be numeric
    lob.writeData("text", "5");

    const systemAssigned: oracledb.TokenAuthConfigAzure = {
        authType: "azureManagedIdentity",
        scopes: "https://database.example.com/.default",
    };
    const userAssigned: oracledb.TokenAuthConfigAzure = {
        authType: "azureManagedIdentity",
        clientId: "managed-identity-client-id",
        scopes: ["https://database.example.com/.default"],
        proxy: {},
    };
    await oracledb.getConnection({ externalAuth: true, tokenAuthConfigAzure: systemAssigned });
    await oracledb.createPool({ externalAuth: true, tokenAuthConfigAzure: systemAssigned });
    await oracledb.getConnection({ externalAuth: true, tokenAuthConfigAzure: userAssigned });
    await oracledb.createPool({ externalAuth: true, tokenAuthConfigAzure: userAssigned });
    // @ts-expect-error service principal credentials are still required
    const missingCredentials: oracledb.TokenAuthConfigAzure = { authType: "azureServicePrincipal", scopes: "resource" };
    // @ts-expect-error managed identity scopes are required
    const missingScopes: oracledb.TokenAuthConfigAzure = { authType: "azureManagedIdentity" };
    // @ts-expect-error managed identity accepts only a single scope
    systemAssigned.scopes = ["https://database.example.com", "https://other.example.com"];
    // @ts-expect-error client ID must be a string
    userAssigned.clientId = 42;
    // @ts-expect-error authority must not be supplied for managed identity
    systemAssigned.authority = "https://login.microsoftonline.com/tenant/";
    // @ts-expect-error client secret must not be supplied for managed identity
    userAssigned.clientSecret = "secret";

    const tokenAuthConnectString = "(DESCRIPTION=(ADDRESS=(PROTOCOL=TCPS)(HOST=dbhost)(PORT=2484))"
        + "(CONNECT_DATA=(SERVICE_NAME=orcl))(SECURITY=(TOKEN_AUTH=AZURE_MANAGED_IDENTITY)"
        + "(AZURE_DB_APP_ID_URI=https://database.example.com)(TLS_SERVER_DN_MATCH=TRUE)))";
    await oracledb.getConnection({ connectString: tokenAuthConnectString, tokenAuthConfigAzure: { proxy: {} } });
    await oracledb.createPool({ connectString: tokenAuthConnectString, tokenAuthConfigAzure: { proxy: {} } });
    // @ts-expect-error a proxy alone cannot be combined with incomplete credentials
    const partialCredentials: oracledb.TokenAuthConfigAzure = { proxy: {}, clientId: "client-id" };

    await oracledb.getConnection({ connectString: "localhost/orclpdb1", useEzTLS: true });
    await oracledb.createPool({ connectString: "tcps://localhost:2484/orclpdb1", useEzTLS: false });
    // @ts-expect-error useEzTLS must be boolean
    await oracledb.getConnection({ useEzTLS: "true" });
    // @ts-expect-error useEzTLS must be boolean
    await oracledb.createPool({ useEzTLS: 1 });
    // @ts-expect-error the runtime option is case-sensitive
    await oracledb.getConnection({ useEzTls: true });
};

export const version26TransactionPriorityTests = async (): Promise<void> => {
    const connection = await oracledb.getConnection({ user: "test" });
    expectType<"HIGH">(oracledb.TXN_PRIORITY_HIGH);
    expectType<"MEDIUM">(oracledb.TXN_PRIORITY_MEDIUM);
    expectType<"LOW">(oracledb.TXN_PRIORITY_LOW);
    expectType<"">(oracledb.TXN_PRIORITY_DEFAULT);

    connection.txnPriority = oracledb.TXN_PRIORITY_HIGH;
    expectType<oracledb.TransactionPriority>(connection.txnPriority);
    await oracledb.getConnection({ txnPriority: oracledb.TXN_PRIORITY_LOW });
    await oracledb.createPool({ txnPriority: oracledb.TXN_PRIORITY_MEDIUM });
    // @ts-expect-error unsupported transaction priority
    await oracledb.getConnection({ txnPriority: "URGENT" });
};

export const version26TracingTests = async (): Promise<void> => {
    const connection = await oracledb.getConnection({ user: "test" });
    connection.databaseOpenTelemetryTracing = true;
    expectType<boolean | undefined>(connection.databaseOpenTelemetryTracing);
    connection.ecid = "request-123";

    await connection.execute("select id from test_table", [], {
        fetchTypeHandler(metadata, rowsetMetaData) {
            expectType<ReadonlyArray<oracledb.Metadata<any>>>(rowsetMetaData);
            // @ts-expect-error rowsetMetaData must not be modified
            rowsetMetaData.push(metadata);
            return metadata.name === "ID" ? { type: oracledb.STRING } : undefined;
        },
    });
};

export const version26StreamingAndNotificationTests = async (): Promise<void> => {
    const connection = await oracledb.getConnection({ user: "test" });
    const result = await connection.execute<{ ID: number }>("select id from test_table", [], { resultSet: true });
    const resultSet = result.resultSet!;
    connection.queryStream<{ ID: number }>("select id from test_table", [], { rowsPerDataEvent: 10 });
    resultSet.toQueryStream({ rowsPerDataEvent: 10 });
    // @ts-expect-error rowsPerDataEvent must be numeric
    resultSet.toQueryStream({ rowsPerDataEvent: "10" });

    await connection.subscribe("TEST_QUEUE", {
        namespace: oracledb.SUBSCR_NAMESPACE_AQ,
        clientInitiated: true,
        callback(message) {
            expectType<oracledb.SubscriptionTable[] | undefined>(message.tables);
            message.queries?.forEach(query => {
                expectType<bigint | undefined>(query.id);
                expectType<number | undefined>(query.operation);
            });
            expectType<string | undefined>(message.consumerName);
            expectType<Buffer | undefined>(message.msgId);
            expectType<Buffer | undefined>(message.originalMsgId);
            expectType<string | undefined>(message.senderAgentAddress);
            expectType<string | undefined>(message.senderAgentName);
            expectType<number | undefined>(message.senderAgentProtocol);
            expectType<bigint>(message.regId);
        },
    });

    const queue = await connection.getQueue<Buffer>("TEST_QUEUE");
    const message = await queue.deqOne();
    if (message) {
        expectType<Date | undefined>(message.enqTime);
    }
};
