var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var PDFQueryObject = "";
var LotContentsObject = "";
var UnitObject = "";
try {
    var body = $.request.body;
    var responseMsg = 'responseMsg';
    responseMsg = responseMsg + "responseMsg1: ";
    $.response.setBody(responseMsg);
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var FormName = viewData.FormName;
        var QueryName = viewData.QueryName;
        var paramVar = viewData.paramVar;
        var Opertin = viewData.Operation;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var unitKey_ = "";
        PDFQueryObject = XSDS.$importEntity(schemaName, cdsName + "PDFQuery", {}, {
            $schemaName: schemaName
        });
        LotContentsObject = XSDS.$importEntity(schemaName, cdsName + "LotContents", {}, {
            $schemaName: schemaName
        });
        UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {}, {
            $schemaName: schemaName
        });
        if (FormName != null && FormName != undefined && (FormName == "eDHR" || FormName == "eBMR") && Opertin != 'CreateCustomQueryData' && Opertin != 'deleteCustomQueryData') {
            var unitRecord = UnitObject.$query().$where((UnitObject.$field("UnitNumber").$eq(paramVar)));
            var unitKey_Data = unitRecord.$execute();
            if (unitKey_Data.length > 0) {
                unitKey_ = unitKey_Data[0].UnitKey;
            }
        }
        responseMsg = responseMsg + "unitRecord: " + unitKey_;
        if (FormName != null && FormName != undefined && FormName == "Lot History Report") {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: QueryName
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    var conn = $.hdb.getConnection();
                    var tempParm = "'" + paramVar + "'";
                    var query = 'select "ChildLotNumber" from "' + schemaName + "\".\"" + schemaName + '::' + cdsName + 'LotContents" where "Ancestor"=' + tempParm;
                    var rs = conn.executeQuery(query);
                    var chilLot = '';
                    if (rs.length < 1) {
                        chilLot = tempParm;
                    }
                    for (var i = 0; i < rs.length; i++) {
                        responseMsg = responseMsg + '<%>' + rs[i].ChildLotNumber + '<%>';
                        if (i == 0) {
                            chilLot = tempParm + ",'" + rs[i].ChildLotNumber + "'";
                        } else {
                            chilLot = chilLot + ",'" + rs[i].ChildLotNumber + "'";
                        }
                    }
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Lot Serialization History_Query'
                    });
                    //temp_resp = SltnInsertObject.Query+chilLot+")";
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Lot Split_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'LotLossGain_Query'
                    });
                    temp_resp = SltnInsertObject.Query + chilLot + ")";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    var totalrecQuery = PDFQueryObject.$query().$where(PDFQueryObject.$field("FormName").$eq('Lot History Report'));
                    var totalrec = totalrecQuery.$execute();
                    var position = parseInt(totalrec.length);
                    responseMsg = responseMsg + '<position>' + position + '<position>';
                    //var intposition= parseInt(position);
                    for (var x = 0; x < rs.length; x++) {
                        position = position + 1;
                        var entityObject = {};
                        entityObject.FormName = 'Lot History Report';
                        entityObject.QueryName = 'LH_' + rs[x].ChildLotNumber + '/ChildLotHistory' + '_Query';
                        var insQuery = 'select ';
                        insQuery = insQuery + 'SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ( ';
                        insQuery = insQuery + 'uh."CreationTime",(select "TimeZone" from ' + schemaName + '.' + schemaName + '::' + cdsName + 'Configuration" where "ConfigurationStatus"=\'TRUE\'))),\'.\') as "CreationTime",';
                        insQuery = insQuery + 'trans."EquipmentName",';
                        insQuery = insQuery + 'trans."ProductionLine",';
                        insQuery = insQuery + 'uh."Status",';
                        insQuery = insQuery + 'uh."CurrentOperationName",';
                        insQuery = insQuery + 'uh."QtyCreated",';
                        insQuery = insQuery + 'uh."QtyStarted",';
                        insQuery = insQuery + 'uh."QtyCompleted",';
                        insQuery = insQuery + 'trans."EmployeeId" as "EmployeeName",';
                        insQuery = insQuery + 'uh."ESignature"';
                        insQuery = insQuery + 'from ';
                        insQuery = insQuery + schemaName + '.' + schemaName + '::' + cdsName + 'UnitHistory" as uh join';
                        insQuery = insQuery + schemaName + '.' + schemaName + '::' + cdsName + 'Unit" as u on uh."UnitKey.UnitKey" = u."UnitKey"';
                        insQuery = insQuery + 'join';
                        insQuery = insQuery + schemaName + '.' + schemaName + '::' + cdsName + 'Transaction" as trans on ';
                        insQuery = insQuery + 'uh."Transactions.TransactionId"=trans."TransactionId"';
                        entityObject.Query = insQuery + 'and u."UnitNumber" =' + "'" + rs[x].ChildLotNumber + "'";
                        entityObject.ResetQuery = insQuery;
                        entityObject.Position = position;
                        var insertPDF = new PDFQueryObject(entityObject);
                        insertPDF.$save();
                    }
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: QueryName
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Lot Serialization History_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Lot Split_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'LotLossGain_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    var childLotQuery = PDFQueryObject.$query().$where((PDFQueryObject.$field("FormName").$eq('Lot History Report')).$and(PDFQueryObject.$field("QueryName").$like('%/ChildLotHistory_Query%')));
                    var records = childLotQuery.$execute();
                    responseMsg = responseMsg + 'Lot History Report' + Opertin + ':' + QueryName + '<><>' + records.length;
                    for (var u = 0; u < records.length; u++) {
                        var entity = PDFQueryObject.$get({
                            QueryName: records[u].QueryName
                        });
                        entity.$discard();
                        responseMsg = responseMsg + '<><obj><>' + records[u].QueryName + '<*>';
                    }
                }
            }
        } else if (FormName != null && FormName != undefined && FormName == "Plan History") {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //PlanOrderHistory_Query query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Plan Order History_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    //responseMsg = responseMsg+"After Query"+temp_resp;
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Material Issued Summary_Query query
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Material Issued Summary_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //PlanHisPacMtrlIssSumm_Query query
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Packing Material Issued Summary_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    var sfgNumber = '';
                    var fgNumber = '';
                    var SelectedOrdNumber = viewData.slctdOrdrNmbr;
                    var planOrderType = 'FG';
                    if (SelectedOrdNumber.startsWith("SFG")) {
                        planOrderType = 'SFG';
                        sfgNumber = viewData.slctdOrdrNmbr;
                    } else {
                        fgNumber = viewData.slctdOrdrNmbr;
                    }
                    //FG Lot History_Query query
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'FG Lot History_Query'
                    });
                    if (SelectedOrdNumber != null && SelectedOrdNumber != '' && SelectedOrdNumber != undefined) {
                        temp_resp = SltnInsertObject.Query + "'" + fgNumber + "')";
                    } else {
                        temp_resp = SltnInsertObject.Query + "'')";
                    }
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //SFG Lot History_Query query
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'SFG Lot History_Query'
                    });
                    //SelectedOrdNumber = '';
                    if (SelectedOrdNumber != null && SelectedOrdNumber != '' && SelectedOrdNumber != undefined) {
                        temp_resp = SltnInsertObject.Query + "'" + sfgNumber + "')";
                    } else {
                        temp_resp = SltnInsertObject.Query + "'')";
                    }
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Raw Material Consumption Summary_Query query
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Raw Material Consumption Summary_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //Plan Order History_Query query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Plan Order History_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    //responseMsg = responseMsg+"ResetQuery "+SltnInsertObject.Query;
                    SltnInsertObject.$save();
                    //Material Issued Summary_Query query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Material Issued Summary_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Packing Material Issued Summary_Query query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Packing Material Issued Summary_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //FG Lot History_Query query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'FG Lot History_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //SFG Lot History_Query query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'SFG Lot History_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Raw Material Consumption Summary_Query query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Raw Material Consumption Summary_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                }
            }
        } else if (FormName != null && FormName != undefined && FormName == "Work In Progress") {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                SltnInsertObject = PDFQueryObject.$find({
                    QueryName: "Work In Progress_Query"
                });
                if (paramVar != null && paramVar != '' && paramVar != undefined) {
                    //paramVar = "%"+paramVar
                    temp_resp = SltnInsertObject.Query + " where \"Status\" in ('UNIT_QUEUED','UNIT_STARTED') and b.\"UnitNumber\" = '" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                } else {
                    SltnInsertObject.Query = SltnInsertObject.Query + " where \"Status\" in ('UNIT_QUEUED','UNIT_STARTED')";
                }
                SltnInsertObject.$save();
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: "Work In Progress_Query"
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                }
            }
        }
        //****************************** For WorkOrder ****************************
        else if (FormName != null && FormName != undefined && FormName == 'Work Order History') {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                SltnInsertObject = PDFQueryObject.$find({
                    QueryName: 'Work Order History_Query'
                });
                if (paramVar != null && paramVar != '' && paramVar != undefined) {
                    temp_resp = SltnInsertObject.Query + " where \"OrderNumber\" like '" + paramVar + "%' order by \"CreationTime\" desc";
                    SltnInsertObject.Query = temp_resp;
                } else {
                    SltnInsertObject.Query = SltnInsertObject.Query;
                }
                SltnInsertObject.$save();
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Work Order History_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                }
            }
        }
        //*************************************************************************
        //************************************ BMR ********************************
        else if (FormName != null && FormName != undefined && FormName == 'BMR') {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    /*SltnInsertObject = PDFQueryObject.$find({QueryName:QueryName});
					temp_resp = SltnInsertObject.Query+"'"+paramVar+"'";
					SltnInsertObject.Query = temp_resp;
					SltnInsertObject.$save();*/
                    var conn = $.hdb.getConnection();
                    var tempParm = "'" + paramVar + "'";
                    var query = 'select "ChildLotNumber" from "' + schemaName + "\".\"" + schemaName + '::' + cdsName + 'LotContents" where "Ancestor"=' + tempParm;
                    responseBody = responseBody+ "<uday>"+ query;
                    var rs = conn.executeQuery(query);
                    var chilLot = '';
                    for (var i = 0; i < rs.length; i++) {
                        responseMsg = responseMsg + '<%>' + rs[i].ChildLotNumber + '<%>';
                        if (i == 0) {
                            chilLot = tempParm + ",'" + rs[i].ChildLotNumber + "'";
                        } else {
                            chilLot = chilLot + ",'" + rs[i].ChildLotNumber + "'";
                        }
                    }
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'BMR LotHistory_Query'
                    });
                    //temp_resp = SltnInsertObject.Query+chilLot+")";
                    temp_resp = SltnInsertObject.Query + " where \"UnitNumber\" = '" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'BMR Weighing History_Query'
                    });
                    //temp_resp = SltnInsertObject.Query+chilLot+")";
                    temp_resp = SltnInsertObject.Query + " where \"UnitNumber\" = '" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'BMR Lot Serialization History_Query'
                    });
                    //temp_resp = SltnInsertObject.Query+chilLot+")";
                    temp_resp = SltnInsertObject.Query + " where \"ProcessedAs\" = '" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'BMRLotSplit_Query'
                    });
                    //temp_resp = SltnInsertObject.Query+chilLot+")";
                    temp_resp = SltnInsertObject.Query + " where \"Ancestor\" = '" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    temp_resp = '';
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'BMR LotLossGain_Query'
                    });
                    //temp_resp = SltnInsertObject.Query+chilLot+")";
                    temp_resp = SltnInsertObject.Query + " where \"LotNumber\" = '" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //*** Child Lots ****
                    var totalrecQuery = PDFQueryObject.$query().$where(PDFQueryObject.$field("FormName").$eq('BMR'));
                    var totalrec = totalrecQuery.$execute();
                    var position = parseInt(totalrec.length);
                    responseMsg = responseMsg + '<position>' + position + '<position>';
                    //var intposition= parseInt(position);
                    for (var x = 0; x < rs.length; x++) {
                        position = position + 1;
                        var entityObject = {};
                        entityObject.FormName = 'BMR';
                        entityObject.QueryName = 'BMR_' + rs[x].ChildLotNumber + '/ChildLotHistory' + '_Query';
                        var insQuery = 'select ';
                        insQuery = insQuery + 'SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ( ';
                        insQuery = insQuery + 'uh."CreationTime",(select "TimeZone" from "' + schemaName + "\".\"" + schemaName + '::' + cdsName + 'Configuration" where "ConfigurationStatus"=\'TRUE\'))),\'.\') as "CreationTime",';
                        insQuery = insQuery + 'trans."EquipmentName",';
                        insQuery = insQuery + 'trans."ProductionLine",';
                        insQuery = insQuery + 'uh."Status",';
                        insQuery = insQuery + 'uh."CurrentOperationName",';
                        insQuery = insQuery + 'uh."QtyCreated",';
                        insQuery = insQuery + 'uh."QtyStarted",';
                        insQuery = insQuery + 'uh."QtyCompleted",';
                        insQuery = insQuery + 'trans."EmployeeId" as "EmployeeName",';
                        insQuery = insQuery + 'uh."ESignature"';
                        insQuery = insQuery + 'from ';
                        insQuery = insQuery + schemaName + '.' + schemaName + '::' + cdsName + 'UnitHistory" as uh join';
                        insQuery = insQuery + schemaName + '.' + schemaName + '::' + cdsName + 'Unit" as u on uh."UnitKey.UnitKey" = u."UnitKey"';
                        insQuery = insQuery + 'join';
                        insQuery = insQuery + schemaName + '.' + schemaName + '::' + cdsName + 'Transaction" as trans on ';
                        insQuery = insQuery + 'uh."Transactions.TransactionId"=trans."TransactionId"';
                        entityObject.Query = insQuery + 'and u."UnitNumber" =' + "'" + rs[x].ChildLotNumber + "'";
                        entityObject.ResetQuery = insQuery;
                        entityObject.Position = position;
                        var insertPDF = new PDFQueryObject(entityObject);
                        insertPDF.$save();
                    }
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    var oEntityQuery = PDFQueryObject.$query().$where((PDFQueryObject.$field("FormName").$eq('BMR')).$and(PDFQueryObject.$field("QueryName").$like('%/ChildLotHistory_Query%')));
                    var oEntity = oEntityQuery.$execute();
                    responseMsg = responseMsg + 'Executed BMR' + Opertin + ':' + QueryName + '<><>' + oEntity.length;
                    for (var u = 0; u < oEntity.length; u++) {
                        var entity = PDFQueryObject.$get({
                            QueryName: oEntity[u].QueryName
                        });
                        entity.$discard();
                        responseMsg = responseMsg + '<><obj><>' + oEntity[u].QueryName + '<*>';
                    }
                    var oEntityQuery2 = PDFQueryObject.$query().$where((PDFQueryObject.$field("FormName").$eq('BMR')).$and(PDFQueryObject.$field("QueryName").$unlike('%/ChildLotHistory_Query%')));
                    var oEntity2 = oEntityQuery2.$execute();
                    for (var x = 0; x < oEntity2.length; x++) {
                        var entity = PDFQueryObject.$get({
                            QueryName: oEntity2[x].QueryName
                        });
                        entity.Query = entity.ResetQuery;
                        entity.$save();
                    }
                    responseMsg = responseMsg + 'Executed BMR' + Opertin + ':' + QueryName;
                }
            }
        } else if (FormName != null && FormName != undefined && FormName == 'MaterialSummary') {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //PlanOrderHistory_Query query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'MaterialSummary_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    if (paramVar != "") {
                        var PartparamVar = "%" + paramVar.PartName
                        temp_resp = SltnInsertObject.Query + "'" + PartparamVar + "'";
                    } else temp_resp = SltnInsertObject.ResetQuery + "'%'";
                    //responseMsg = responseMsg+"After Query"+temp_resp;
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'MaterialIssuedSummary_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery + " where \"Status\" = '" + paramVar.Status + "' and \"PartKey.PartName\" = '" + paramVar.PartName + "' and \"ReceivingBatchNumber\" = '" + paramVar.ReceivingBatchNumber + "'";
                    //responseMsg = responseMsg+"ResetQuery "+SltnInsertObject.Query;
                    SltnInsertObject.$save();
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //Material Summary query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'MaterialSummary_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    //responseMsg = responseMsg+"ResetQuery "+SltnInsertObject.Query;
                    SltnInsertObject.$save();
                    //Material Issued Summary query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'MaterialIssuedSummary_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    //responseMsg = responseMsg+"ResetQuery "+SltnInsertObject.Query;
                    SltnInsertObject.$save();
                }
            }
        } else if (FormName != null && FormName != undefined && FormName == 'eBMR') {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //Unit history Query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMR UnitHistory_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    //responseMsg = responseMsg+"After Query"+temp_resp;
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //******************************************************************
                    //Checklist Query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRCheklist_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "' order by a.\"CheckListName\" desc";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //*******************************************************************
                    //Consumption query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRConsumption_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Comments query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRComments_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Defects query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRDefect_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Scrap query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRScrap_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Hold query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRHold_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Deviation Query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMR DeviationLog_Query'
                    });
                    //temp_resp = SltnInsertObject.Query+"'"+paramVar+"'"; 
                    temp_resp = SltnInsertObject.Query + unitKey_;
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //UnitHistory query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMR UnitHistory_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    //responseMsg = responseMsg+"ResetQuery "+SltnInsertObject.Query;
                    SltnInsertObject.$save();
                    //Checklist query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRCheklist_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Consumption query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRConsumption_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Comments query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRComments_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Defect query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRDefect_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Scrap query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRScrap_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Hold query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMRHold_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                   
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Deviation log query					
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eBMR DeviationLog_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                }
            }
            if (Opertin != null && Opertin != undefined && Opertin == 'CreateCustomQueryData') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    // Custom Query Data
                    SltnInsertObject = PDFQueryObject.$query().$where(PDFQueryObject.$field("FormName").$eq('eBMR')).$order({
                        $by: "Position",
                        $desc: true
                    }).$execute();
                    var Position = SltnInsertObject.length
                        // Create the Custom Query
                    for (var cus = 0; cus < paramVar.length; cus++) {
                        var customQueryData = {};
                        var ColumnNames = "";
                        var ColumnType = "";
                        Position = Position + 1
                            // Retrive the Column Information
                        for (var Col = 0; Col < paramVar[cus].Column.length; Col++) {
                            if (paramVar[cus].Column[Col].AttributeName == "DataCollectedTime") {
                                ColumnNames = ColumnNames + "SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (\"" + paramVar[cus].Column[Col].AttributeName + "\"," + "(" + "select \"TimeZone\" from \"" + schemaName + "\".\"" + schemaName + "::" + cdsName + "Configuration\" where \"ConfigurationStatus\"=\'TRUE\'))),\'.\')as " + "\"DataCollectedTime" + "\"" + ",";
                            } else {
                                ColumnNames += "\"" + paramVar[cus].Column[Col].AttributeName + "\"" + ","
                            }
                        }
                        ColumnNames = ColumnNames.substring(0, ColumnNames.length - 1)
                        var constantquery = "SELECT " + ColumnNames + " FROM \"" + schemaName + "\".\"UDA." + paramVar[cus].Name + "\""
                        customQueryData.FormName = "eBMR"
                        customQueryData.QueryName = "eBMRDCS-" + paramVar[cus].Name + "_Query"
                        customQueryData.Query = constantquery + " where \"UnitKey\" ='" + paramVar[cus].Rows[0].UnitKey + "'"
                        customQueryData.ResetQuery = constantquery + " where \"UnitKey\" ="
                        customQueryData.Sequence = 1
                        customQueryData.Position = Position
                        var oPDFeBMREntity = new PDFQueryObject(customQueryData);
                        oPDFeBMREntity.$save();
                    }
                    responseMsg = responseMsg + "eBMRQuery-->" + customQueryData.ResetQuery;
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'deleteCustomQueryData') {
                for (var cus = 0; cus < paramVar.length; cus++) {
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: "eBMRDCS-" + paramVar[cus].Name + "_Query"
                    });
                    SltnInsertObject.$discard();
                }
            }
        } else if (FormName != null && FormName != undefined && FormName == 'eDHR') {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //Unit history Query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHR UnitHistory_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    //responseMsg = responseMsg+"After Query"+temp_resp;
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Checklist Query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRCheklist_Query'
                    });
                    //temp_resp = SltnInsertObject.Query+"'"+paramVar+"'";
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "' order by a.\"CheckListName\" desc";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Consumption query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRConsumption_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Comments query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRComments_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Defects query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRDefect_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Scrap query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRScrap_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Hold query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRHold_Query'
                    });
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Deviation Query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRDeviationLog_Query'
                    });
                    temp_resp = SltnInsertObject.Query + unitKey_;
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //UnitHistory query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHR UnitHistory_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    //responseMsg = responseMsg+"ResetQuery "+SltnInsertObject.Query;
                    SltnInsertObject.$save();
                    //Checklist query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRCheklist_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Consumption query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRConsumption_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Comments query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRComments_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Defect query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRDefect_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Scrap query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRScrap_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Hold query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRHold_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                    //Deviation log query					
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'eDHRDeviationLog_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                }
            }
            if (Opertin != null && Opertin != undefined && Opertin == 'CreateCustomQueryData') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    // Custom Query Data
                    SltnInsertObject = PDFQueryObject.$query().$where(PDFQueryObject.$field("FormName").$eq('eDHR')).$order({
                        $by: "Position",
                        $desc: true
                    }).$execute();
                    var Position = SltnInsertObject.length
                        // Create the Custom Query
                    for (var cus = 0; cus < paramVar.length; cus++) {
                        var customQueryData = {};
                        var ColumnNames = "";
                        var ColumnType = "";
                        Position = Position + 1
                            // Retrive the Column Information
                        for (var Col = 0; Col < paramVar[cus].Column.length; Col++) {
                            if (paramVar[cus].Column[Col].AttributeName == "DataCollectedTime") {
                                ColumnNames = ColumnNames + "SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (\"" + paramVar[cus].Column[Col].AttributeName + "\"," + "(" + "select \"TimeZone\" from \"" + schemaName + "\".\"" + schemaName + "::" + cdsName + "Configuration\" where \"ConfigurationStatus\"=\'TRUE\'))),\'.\')as " + "\"DataCollectedTime" + "\"" + ",";
                            } else {
                                ColumnNames += "\"" + paramVar[cus].Column[Col].AttributeName + "\"" + ","
                            }
                        }
                        ColumnNames = ColumnNames.substring(0, ColumnNames.length - 1)
                        var constantquery = "SELECT " + ColumnNames + " FROM \"" + schemaName + "\".\"UDA." + paramVar[cus].Name + "\""
                        customQueryData.FormName = "eDHR"
                        customQueryData.QueryName = "eDHRDCS-" + paramVar[cus].Name + "_Query"
                        customQueryData.Query = constantquery + " where \"UnitKey\" ='" + paramVar[cus].Rows[0].UnitKey + "'"
                        customQueryData.ResetQuery = constantquery + " where \"UnitKey\" ="
                        customQueryData.Sequence = 1
                        customQueryData.Position = Position
                        var oPDFeBMREntity = new PDFQueryObject(customQueryData);
                        oPDFeBMREntity.$save();
                    }
                    responseMsg = responseMsg + "eDHRQuery" + SltnInsertObject.length;
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'deleteCustomQueryData') {
                for (var cus = 0; cus < paramVar.length; cus++) {
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: "eDHRDCS-" + paramVar[cus].Name + "_Query"
                    });
                    SltnInsertObject.$discard();
                }
            }
        } else if (FormName != null && FormName != undefined && FormName == 'Material Reservation Summary') {
            var btwnDates = viewData.dates;
            var fromDate = btwnDates.split('_')[0];
            var toDate = btwnDates.split('_')[1];
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //Mater Cols query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Material Reservation_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    //"ManufacturingDate" between to_date(\''+strtDate+'\', \'MON dd, yyyy\') and to_date(\''+endDate+'\', \'MON dd, yyyy\') group by a."SemiFinishedPart.PartName"';
                    if (fromDate != "" && toDate != "") {
                        temp_resp = SltnInsertObject.Query + "  where \"ManufacturingDate\" between to_date(\'" + fromDate + "\', \'MON dd, yyyy\') and to_date(\'" + toDate + "\', \'MON dd, yyyy\') and\"SemiFinishedPart.PartName\" ='" + paramVar + "' group by \"SemiFinishedPart.PartName\"";
                    } else {
                        temp_resp = SltnInsertObject.Query + "  where \"SemiFinishedPart.PartName\" ='" + paramVar + "' group by \"SemiFinishedPart.PartName\"";
                    }
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                    //Mater Cols query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Material Reservation Summary_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    if (fromDate != "" && toDate != "") {
                        temp_resp = SltnInsertObject.Query + " where \"ManufacturingDate\" between to_date(\'" + fromDate + "\', \'MON dd, yyyy\') and to_date(\'" + toDate + "\', \'MON dd, yyyy\') and \"SemiFinishedPart.PartName\" ='" + paramVar + "' ";
                    } else {
                        temp_resp = SltnInsertObject.Query + " where  \"SemiFinishedPart.PartName\" ='" + paramVar + "' ";
                    }
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    //Mater_Cols query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Material Reservation_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    //responseMsg = responseMsg+"ResetQuery "+SltnInsertObject.Query;
                    SltnInsertObject.$save();
                    //Mater_Cols query
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Material Reservation Summary_Query'
                    });
                    //responseMsg = responseMsg+"After find";
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    //responseMsg = responseMsg+"ResetQuery "+SltnInsertObject.Query;
                    SltnInsertObject.$save();
                }
            }
        }
        //*************************************************************************
        else if (FormName != null && FormName != undefined && FormName == 'Weighing and Dispensing') {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                SltnInsertObject = PDFQueryObject.$find({
                    QueryName: 'Weighing and Dispensing_Query'
                });
                temp_resp = SltnInsertObject.Query + " where \"BatchNo\" ='" + paramVar + "'";
                SltnInsertObject.Query = temp_resp;
                SltnInsertObject.$save();
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != undefined) {
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: 'Weighing and Dispensing_Query'
                    });
                    SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                    SltnInsertObject.$save();
                }
            }
        } else {
            if (Opertin != null && Opertin != undefined && Opertin == 'update') {
                var temp_resp = '';
                var SltnInsertObject = null;
                if (paramVar != null && paramVar != '' && paramVar != undefined) {
                    SltnInsertObject = PDFQueryObject.$find({
                        QueryName: QueryName
                    });
                    //responseMsg = responseMsg+"After find";
                    temp_resp = SltnInsertObject.Query + "'" + paramVar + "'";
                    //responseMsg = responseMsg+"After Query"+temp_resp;
                    SltnInsertObject.Query = temp_resp;
                    SltnInsertObject.$save();
                }
            } else if (Opertin != null && Opertin != undefined && Opertin == 'reset') {
                var SltnInsertObject = null;
                /*if(paramVar!=null && paramVar!='' && paramVar!=undefined){
					SltnInsertObject = PDFQueryObject.$find({QueryName:QueryName});
					
					SltnInsertObject.Query = SltnInsertObject.ResetQuery;
					SltnInsertObject.$save();
					
				}else{*/
                responseMsg = responseMsg + "<<called>>";
                SltnInsertObject = PDFQueryObject.$find({
                    QueryName: QueryName
                });
                SltnInsertObject.Query = SltnInsertObject.ResetQuery;
                SltnInsertObject.$save();
                //}
            }
        }
    }
    $.response.setBody(responseMsg);
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}