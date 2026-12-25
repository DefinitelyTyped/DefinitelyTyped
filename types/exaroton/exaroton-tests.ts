import { Client, Request, RequestError, Response, ServerStatus } from "exaroton";
import { MinecraftServer, Notifications } from "mc-server-management";

const client = new Client("my token");

class MyResponse extends Response<string> {
    myData = "";

    override setBody(body: Record<string, unknown> | string) {
        super.setBody(body);
        this.myData = "1234";
    }

    override getData(): string {
        return this.myData;
    }
}

class MyRequest extends Request<MyResponse> {
    override headers = { "X-MY-HEADER": "test" };
}

client.request(new MyRequest()).then(response => {
    console.log(response.getData());
});

const startServer = async (name: string) => {
    try {
        const { name, email } = await client.getAccount();
        console.log(`Using Account ${name} (${email})`);
    } catch (err: unknown) {
        if (err instanceof RequestError) {
            console.error(`${err.statusCode}: ${err.message}`);
        }
    }

    // general server info
    const servers = await client.getServers();
    const myServer = servers.find(s => s.name === name);
    if (!myServer) throw Error("Server not found");
    await myServer.setMOTD("Hello World");
    console.log(myServer.status);
    if (myServer.hasStatus([myServer.STATUS.ONLINE, ServerStatus.STARTING])) return;
    await myServer.start();
    console.log(`${myServer.name} has been started. Running on: ${myServer.address}`);
    console.log(myServer.status);
    console.log(myServer.players?.max);

    // create a new server
    const server = await client.createServer({
        name: "example",
        softwareType: "vanilla",
        motd: "My cool server!",
        timezone: "Europe/Berlin",
        region: "eu",
    });
    console.log(`Created server ${server.address}`);

    // delete a server
    await server.delete();

    // server config
    const myServerProperties = myServer.getFile("server.properties");
    const config = myServerProperties.getConfig();
    console.log(myServerProperties.getContent());

    const options = await config.getOptions();

    options.get("max-players")?.setValue(26);
    options.get("pvp")?.setValue(false);

    await myServer.extendStopTime(120);

    await config.save();

    // server properties
    const properties = await myServer.getProperties();
    console.log(properties["autostop"], properties["autostop-time"]);

    await myServer.setProperties({ "autostop": true, "autostop-time": 10 });

    // edit server region
    await server.transfer("na");

    // manage software
    const software = await client.getSoftware();
    console.log(software);

    const softwareDetails = await server.getSoftwareDetails("softwareId");
    console.log(
        `${softwareDetails.name} ${softwareDetails.version} requires a reinstall: ${softwareDetails.reinstall}`,
    );

    await server.installSoftware("softwareId", softwareDetails.reinstall);

    // credit pools
    const pools = await client.getPools();
    console.log(pools);

    const pool = client.pool("id");
    await pool.get();
    const poolTransactions = await pool.getTransactions();
    console.log(`${pool.name}: ${pool.credits}`);
    console.log(poolTransactions);

    const members = await pool.getMembers();
    console.log(members);

    const poolServers = await pool.getServers();
    console.log(poolServers);

    // backups
    const backups = await server.getBackups();
    console.log(backups.running);
    for (const backup of backups.items) {
        console.log(`${backup.id}: ${backup.name} (${backup.status})`);
    }

    const backup = await server.createBackup({
        name: "pre-update",
        backupAccount: "backupAccountId",
    });
    while (backup.isCreating()) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        await backup.get();
    }

    await backup.get();
    await backup.rename("new name");
    await backup.restore();
    await backup.delete();

    const backupAccounts = await server.getBackupAccounts();
    for (const backupAccount of backupAccounts) {
        console.log(
            `${backupAccount.name} (${backupAccount.provider}): ${backupAccount.storage?.used} / ${backupAccount.storage?.limit}`,
        );
    }

    let backupSettings = await server.getBackupSettings();
    console.log(backupSettings.enabled, backupSettings.limit, backupSettings.interval);
    await server.setBackupSettings({ enabled: false, limit: 10, interval: 86400 });

    // manage domains
    const domains = await server.getDomains();
    for (const domain of domains) {
        console.log(`${domain.domain}: ${domain.status}`);
    }
    const newDomain = await server.addDomain("play.example.com");
    console.log(`Set the NS records of your domain to: ${newDomain.nameservers?.join(", ")}`);

    await newDomain.get();
    await newDomain.check();
    await newDomain.update({ protocol: "https", port: 8080 });
    await newDomain.delete();

    // manage access
    const accessList = await server.getAccessList();
    for (const access of accessList) {
        console.log(`${access.account?.name}: ${access.permissions?.join(", ")}`);
    }

    const newAccess = await server.addAccess("username", ["server", "stop", "console"]);
    console.log(newAccess.permissions);

    const access = server.getAccess("accessId");
    await access.get();
    await access.setPermissions(["server", "stop"]);
    await access.delete();

    // websockets
    myServer.subscribe();
    myServer.on("status", server => console.log(server.status));
    myServer.subscribe("console");
    myServer.on("console:line", data => console.log(data));
    myServer.subscribe("tick");
    myServer.on("tick:tick", data => {
        console.log(`Tick time: ${data.averageTickTime}ms`);
        console.log(`TPS: ${data.tps}`);
    });
    myServer.subscribe(["stats", "heap"]);
    myServer.on("stats:stats", data => console.log(data.memory.usage));
    myServer.on("heap:heap", data => console.log(data.usage));
    myServer.unsubscribe();

    // management protocol
    myServer.subscribe("management");
    const stream = myServer.getWebsocketClient().getStream("management");
    if (typeof stream === "boolean") return;

    const managementStream = stream;
    myServer.on("status", (server) => console.log(server.players.count));
    console.log(managementStream);

    const connection = managementStream.getProxyConnection();

    const mcServer = new MinecraftServer(connection);
    const status = await mcServer.getStatus();
    console.log(status);

    mcServer.on(Notifications.ALLOWLIST_ADDED, data => {
        console.log("Allowlist added", data);
    });

    // paginated lists
    const account = await client.getAccount();
    let page = 1, transactions;
    do {
        transactions = await account.getTransactions(page++);
        for (const transaction of transactions.items) {
            console.log(`${transaction.type}: ${transaction.credits}`);
        }
    } while (transactions.hasNextPage());

    // list regions
    const regions = await client.getRegions();
    for (const region of regions) {
        console.log(`${region.id}: ${region.name}`);
    }
};

startServer("my server").then(() => console.log("Server started"));
