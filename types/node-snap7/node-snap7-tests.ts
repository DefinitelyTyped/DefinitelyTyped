// see: https://www.npmjs.com/package/node-snap7#api
// see: https://github.com/mathiask88/node-snap7-testsuite
// see: http://definitelytyped.org/guides/contributing.html

import snap7 = require("node-snap7");

let s7client = new snap7.S7Client();

// Playing Variables ...

let l_TSAP = ["02", "00"];
let r_TSAP = ["02", "00"];

let localTSAP = parseInt(l_TSAP.join(""), 16);
let remoteTSAP = parseInt(r_TSAP.join(""), 16);
let buffer = new Buffer(20);

let multivarsRead: snap7.MultiVarRead[] = [
    {
        "Area": s7client.S7AreaDB,
        "WordLen": s7client.S7WLByte,
        "DBNumber": 1,
        "Start": 0,
        "Amount": 1,
    },
    {
        "Area": s7client.S7AreaCT,
        "WordLen": s7client.S7WLCounter,
        "Start": 0,
        "Amount": 8,
    },
    {
        "Area": s7client.S7AreaPA,
        "WordLen": s7client.S7WLByte,
        "Start": 0,
        "Amount": 16,
    },
];

let multivarsWrite: snap7.MultiVarWrite[] = [
    {
        "Area": s7client.S7AreaDB,
        "WordLen": s7client.S7WLByte,
        "DBNumber": 1,
        "Start": 0,
        "Amount": 1,
        "Data": new Buffer(10),
    },
    {
        "Area": s7client.S7AreaCT,
        "WordLen": s7client.S7WLCounter,
        "Start": 0,
        "Amount": 8,
        "Data": new Buffer(10),
    },
    {
        "Area": s7client.S7AreaPA,
        "WordLen": s7client.S7WLByte,
        "Start": 0,
        "Amount": 16,
        "Data": new Buffer(10),
    },
];
let datetime = new Date();

// Test Functions ...

function test_synchron(): void {
    let s7client = new snap7.S7Client();

    // API - Control functions
    s7client.Connect();
    s7client.ConnectTo("172.20.30.96", 0, 2);
    s7client.SetConnectionParams("", localTSAP, remoteTSAP);
    s7client.SetConnectionType(s7client.CONNTYPE_BASIC);
    s7client.Disconnect();
    s7client.GetParam(s7client.DstRef);
    s7client.SetParam(s7client.PDURequest, 8);

    // API - Data I/O functions
    s7client.ReadArea(s7client.S7AreaDB, 100, 0, 10, s7client.S7WLByte);
    s7client.WriteArea(s7client.S7AreaDB, 100, 0, 10, s7client.S7WLDWord, buffer);
    s7client.DBRead(100, 0, 10);
    s7client.DBWrite(100, 0, 10, buffer);
    s7client.ABRead(0, 10);
    s7client.ABWrite(100, 10, buffer);
    s7client.EBRead(0, 10);
    s7client.EBWrite(100, 10, buffer);
    s7client.MBRead(0, 10);
    s7client.MBWrite(100, 10, buffer);
    s7client.TMRead(0, 10);
    s7client.TMWrite(100, 10, buffer);
    s7client.CTRead(0, 10);
    s7client.CTWrite(100, 10, buffer);

    let ret_ReadMultiVars = s7client.ReadMultiVars(multivarsRead);
    let ret_WriteMultiVars = s7client.WriteMultiVars(multivarsWrite);

    // API - Directory functions
    s7client.ListBlocks();
    s7client.ListBlocksOfType(s7client.Block_DB);
    s7client.GetAgBlockInfo(s7client.Block_DB, 100);
    s7client.GetPgBlockInfo(buffer);

    // API - Block oriented functions
    s7client.FullUpload(s7client.Block_DB, 100);
    s7client.Upload(s7client.Block_DB, 100);
    s7client.Download(100, buffer);
    s7client.Delete(s7client.Block_DB, 100);
    s7client.DBGet(100);
    s7client.DBFill(100, "a");

    // API - Date/Time functions
    s7client.GetPlcDateTime();
    s7client.SetPlcDateTime(datetime);
    s7client.SetPlcSystemDateTime();

    // API - System info functions
    s7client.ReadSZL(1, 10);
    s7client.ReadSZLList();
    s7client.GetOrderCode();
    s7client.GetCpuInfo();
    s7client.GetCpInfo();

    // API - PLC control functions
    s7client.PlcHotStart();
    s7client.PlcColdStart();
    s7client.PlcStop();
    s7client.CopyRamToRom(100);
    s7client.Compress(100);

    // API - Security functions
    s7client.SetSessionPassword("abc");
    s7client.ClearSessionPassword();
    s7client.GetProtection();

    // API - Properties
    s7client.ExecTime();
    s7client.LastError();
    s7client.PduRequested();
    s7client.PduLength();
    s7client.PlcStatus();
    s7client.Connected();
    s7client.ErrorText(0);
}

function test_asynchron(): void {
    let s7client = new snap7.S7Client();

    // API - Control functions
    s7client.Connect(function(err) {});
    s7client.ConnectTo("172.20.30.96", 0, 2, function(err) {});
    // not asynchron: s7client.SetConnectionParams("", localTSAP, remoteTSAP);
    // not asynchron: s7client.SetConnectionType(s7client.CONNTYPE_BASIC);
    // not asynchron: s7client.Disconnect();
    // not asynchron: s7client.GetParam(s7client.DstRef);
    // not asynchron: s7client.SetParam(s7client.PDURequest, 8);

    // API - Data I/O functions
    s7client.ReadArea(s7client.S7AreaDB, 100, 0, 10, s7client.S7WLByte, function(err, data) {});
    s7client.WriteArea(s7client.S7AreaDB, 100, 0, 10, s7client.S7WLDWord, buffer, function(err) {});
    s7client.DBRead(100, 0, 10, function(err, data) {});
    s7client.DBWrite(100, 0, 10, buffer, function(err) {});
    s7client.ABRead(0, 10, function(err, data) {});
    s7client.ABWrite(100, 10, buffer, function(err) {});
    s7client.EBRead(0, 10, function(err, data) {});
    s7client.EBWrite(100, 10, buffer, function(err) {});
    s7client.MBRead(0, 10, function(err, data) {});
    s7client.MBWrite(100, 10, buffer, function(err) {});
    s7client.TMRead(0, 10, function(err, data) {});
    s7client.TMWrite(100, 10, buffer, function(err) {});
    s7client.CTRead(0, 10, function(err, data) {});
    s7client.CTWrite(100, 10, buffer, function(err) {});

    s7client.ReadMultiVars(multivarsRead, function(err, data) {});
    s7client.WriteMultiVars(multivarsWrite, function(err, data) {});

    // API - Directory functions
    s7client.ListBlocks(function(err, data) {});
    s7client.ListBlocksOfType(s7client.Block_DB, function(err, data) {});
    s7client.GetAgBlockInfo(s7client.Block_DB, 100, function(err, data) {});
    // not asynchron: s7client.GetPgBlockInfo(buffer);

    // API - Block oriented functions
    s7client.FullUpload(s7client.Block_DB, 100, function(err, data) {});
    s7client.Upload(s7client.Block_DB, 100, function(err, data) {});
    s7client.Download(100, buffer, function(err) {});
    s7client.Delete(s7client.Block_DB, 100, function(err) {});
    s7client.DBGet(100, function(err, data) {});
    s7client.DBFill(100, "a", function(err) {});

    // API - Date/Time functions
    s7client.GetPlcDateTime(function(err, data) {});
    s7client.SetPlcDateTime(datetime, function(err) {});
    s7client.SetPlcSystemDateTime(function(err) {});

    // API - System info functions
    s7client.ReadSZL(1, 10, function(err, data) {});
    s7client.ReadSZLList(function(err, data) {});
    s7client.GetOrderCode(function(err, data) {});
    s7client.GetCpuInfo(function(err, data) {});
    s7client.GetCpInfo(function(err, data) {});

    // API - PLC control functions
    s7client.PlcHotStart(function(err) {});
    s7client.PlcColdStart(function(err) {});
    s7client.PlcStop(function(err) {});
    s7client.CopyRamToRom(100, function(err) {});
    s7client.Compress(100, function(err) {});

    // API - Security functions
    s7client.SetSessionPassword("abc", function(err) {});
    s7client.ClearSessionPassword(function(err) {});
    s7client.GetProtection(function(err, data) {});

    // API - Properties
    // not asynchron: s7client.ExecTime();
    // not asynchron: s7client.LastError();
    // not asynchron: s7client.PduRequested();
    // not asynchron: s7client.PduLength();
    s7client.PlcStatus(function(err, data) {});
    // not asynchron: s7client.Connected();
    // not asynchron: s7client.ErrorText(0);
}

// Constants are exposed on client instances, not as module-level enums.
// @ts-expect-error
snap7.Area.S7AreaDB;
// @ts-expect-error
snap7.ConnectionType.CONNTYPE_PG;
// @ts-expect-error
snap7.WordLen.S7WLByte;
// @ts-expect-error
snap7.ParamNumber.RemotePort;
// @ts-expect-error
snap7.BlockType.Block_DB;
// @ts-expect-error
snap7.SubBlockType.SubBlk_DB;
// @ts-expect-error
snap7.LangType.BlockLangDB;
// @ts-expect-error
snap7.Status.S7CpuStatusRun;

// Instance constants cannot be reassigned.
// @ts-expect-error
s7client.S7AreaDB = s7client.S7AreaDB;

// The native addon does not expose a SubBlk_DB property.
// @ts-expect-error
s7client.SubBlk_DB;

// Existing type-only imports remain available.
const area: snap7.Area = s7client.S7AreaDB;
const wordLen: snap7.WordLen = s7client.S7WLByte;
const connectionType: snap7.ConnectionType = s7client.CONNTYPE_PG;
const paramNumber: snap7.ParamNumber = s7client.RemotePort;
const blockType: snap7.BlockType = s7client.Block_DB;
const subBlockType: snap7.SubBlockType = s7client.SubBlk_OB;
const langType: snap7.LangType = s7client.BlockLangDB;
const status: snap7.Status = s7client.S7CpuStatusRun;
s7client.ReadArea(area, 1, 0, 1, wordLen);
s7client.SetConnectionType(connectionType);
s7client.GetParam(paramNumber);
s7client.ListBlocksOfType(blockType);
