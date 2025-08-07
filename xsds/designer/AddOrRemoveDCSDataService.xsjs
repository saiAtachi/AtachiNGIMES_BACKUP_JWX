// this function is use to create and delete DCS attributes.
var responseBody = "";
var schemaName= "";
var cdsName= ""; 
var selectQueryByTimeStampServices =null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        schemaName   = viewData.schemaName;
        cdsName		 = viewData.cdsName;
        selectQueryByTimeStampServices = $.import(schemaName +".xsds.shopfloor", "SelectQueryByTimeStampServices")
        var dcsName = viewData.EntityName;
        var EntityObject = XSDS.$defineEntity("UDATemp." + dcsName, "\""+schemaName+"\"." + "\"UDA." + dcsName + "\"", {
        });
        var DcsEntityObject = XSDS.$importEntity(schemaName, cdsName+"DataCollectionSetAttribute");
        switch (viewData.Cmd) {
            case "AddDCS":
                var data = viewData.JSONData;
                data.OperationName = viewData.OperationName;
                data.Axis = viewData.Axis;
                data.DataCollectedTime = new Date();
                if (EntityObject !== undefined && EntityObject !== null) {
                    var oData = EntityObject.$query().$aggregate().$addFields({
                        maxSerialNumber: EntityObject.SerialNumber.$max()
                    }).$execute();
                    responseBody = responseBody + JSON.stringify(oData);
                    if (oData !== null && oData.length > 0) {
                        var nextSerialNumber = oData[0].maxSerialNumber + 1;
                        data.SerialNumber = nextSerialNumber;
                    } else {
                        data.SerialNumber = 0;
                    }
                    var oEntity = new EntityObject(data);
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Data insertion success."));
                } else {}
                break;
            case "ADD":
                var data = viewData.JSONData;
                data.OperationName = viewData.OperationName;
                data.EquipmentName = viewData.EquipmentName;
                data.DataCollectedTime = new Date();
                if (EntityObject !== undefined && EntityObject !== null) {
                    var oData = EntityObject.$query().$aggregate().$addFields({
                        maxSerialNumber: EntityObject.SerialNumber.$max()
                    }).$execute();
                    responseBody = responseBody + JSON.stringify(oData);
                    if (oData !== null && oData.length > 0) {
                        var nextSerialNumber = oData[0].maxSerialNumber + 1;
                        data.SerialNumber = nextSerialNumber;
                    } else {
                        data.SerialNumber = 0;
                    }
                    var oEntity = new EntityObject(data);
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Data insertion success."));
                } else {}
                break
            case "ADDMULTIPLE":
                var unitkey = viewData.UnitKey;
                var fileData = viewData.csvData;
                try {
                    var arr = fileData[0].split(",");
                    for (var i = 1; i < fileData.length - 1; i++) {
                        var entityObject = {};
                        entityObject.UnitKey = unitkey;
                        entityObject.OperationName = viewData.OperationName;
                        entityObject.DataCollectedTime = new Date();
                        entityObject.EquipmentName = viewData.EquipmentName;
                        var arr1 = fileData[i].split(",");
                        for (var j = 0; j < arr1.length; j++) {
                            var oEntityObject = DcsEntityObject.$find({
                                DcsName: dcsName,
                                AttributeName: arr[j]
                            });
                            if (oEntityObject.AttributeType == "Integer") {
                                entityObject[arr[j]] = parseInt(arr1[j]);
                            } else if (oEntityObject.AttributeType == "String") {
                                entityObject[arr[j]] = arr1[j];
                            } else if (oEntityObject.AttributeType == "DecimalFloat") {
                                entityObject[arr[j]] = parseFloat(arr1[j]);
                            } else if (oEntityObject.AttributeType == "Boolean") {
                            
                                entityObject[arr[j]] = arr1[j];
                              
                            } else if (oEntityObject.AttributeType == "LocalDate") {
                                var splittedValue = arr1[j].split("T")[0];
                                entityObject[arr[j]] = new Date(splittedValue);
                            }
                        }
                        if (EntityObject !== undefined && EntityObject !== null) {
                            var oData = EntityObject.$query().$aggregate().$addFields({
                                maxSerialNumber: EntityObject.SerialNumber.$max()
                            }).$execute();
                            responseBody = responseBody + JSON.stringify(oData);
                            if (oData !== null && oData.length > 0) {
                                var nextSerialNumber = oData[0].maxSerialNumber + 1;
                                entityObject.SerialNumber = nextSerialNumber;
                            } else {
                                entityObject.SerialNumber = 0;
                            }
                            var oEntity = new EntityObject(entityObject);
                            oEntity.$save();
                            $.response.status = $.net.http.CREATED;
                            $.response.setBody(JSON.stringify("Data insertion success."));
                        } else {}
                    }
                } catch (exception) {
                    responseBody = responseBody + 'Invalid Column Name==> ' + arr[j];
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody(responseBody);
                } finally {}
                break;
            case "ADDXML":
               
                var arrayData = viewData.JSONData;
                var equipmentName = viewData.EquipmentName;
                for (var i = 0; i < arrayData.length; i++) {
                    if (EntityObject !== undefined && EntityObject !== null) {
                        var oData = EntityObject.$query().$aggregate().$addFields({
                            maxSerialNumber: EntityObject.SerialNumber.$max()
                        }).$execute();
                        responseBody = responseBody + JSON.stringify(oData);
                        if (oData !== null && oData.length > 0) {
                            var nextSerialNumber = oData[0].maxSerialNumber + 1;
                            arrayData[i].SerialNumber = nextSerialNumber;
                        } else {
                            arrayData[i].SerialNumber = 0;
                        }
                        arrayData[i].EquipmentName = equipmentName;
                        var oEntity = new EntityObject(arrayData[i]);
                        oEntity.OperationName = viewData.OperationName;
                        oEntity.UnitKey = viewData.UnitKey;
                        oEntity.DataCollectedTime = new Date();
                        oEntity.$save();
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Data insertion success."));
                    } else {}
                }
               
                break;
            case "EQPADD":
                var data = viewData.JSONData;
                data.OperationName = viewData.OperationName;
                data.EquipmentName = viewData.EquipmentName;
                data.EquipmentLogId = viewData.EquipmentLogId;
                data.DataCollectedTime = new Date();
                if (EntityObject !== undefined && EntityObject !== null) {
                    var oData = EntityObject.$query().$aggregate().$addFields({
                        maxSerialNumber: EntityObject.SerialNumber.$max()
                    }).$execute();
                    responseBody = responseBody + JSON.stringify(oData);
                    if (oData !== null && oData.length > 0) {
                        var nextSerialNumber = oData[0].maxSerialNumber + 1;
                        data.SerialNumber = nextSerialNumber;
                    } else {
                        data.SerialNumber = 0;
                    }
                    var oEntity = new EntityObject(data);
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Data insertion success."));
                } else {}
                break;
            case "REMOVE":
                var oEntity = EntityObject.$get({
                    SerialNumber: viewData.SerialNumber
                });
                if (oEntity !== null) {
                    oEntity.$discard();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Data deletion success."));
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Unable to delete the data."));
                }
               
                break;
            case "GET":
                var tablename = "UDA." + dcsName
                var SelectQuery = selectQueryByTimeStampServices.TimeStampselectQuery(tablename,schemaName,cdsName)
                var conn = $.hdb.getConnection();
                var query = SelectQuery + 'FROM "'+schemaName+'"."UDA.' + dcsName + '"' + ' WHERE "UnitKey" = ? ';
                var rs = conn.executeQuery(query, viewData.UnitKey);
                var body = [];
                for (var i = 0; i < rs.length; i++) {
                    body[i] = rs[i];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(body));
                break;
            case "GETEQPHISTORY":
                var tablename = "UDA." + dcsName
                var SelectQuery = selectQueryByTimeStampServices.TimeStampselectQuery(tablename,schemaName,cdsName)
                var conn = $.hdb.getConnection();
                var query = SelectQuery + 'FROM "'+schemaName+'"."UDA.'+ dcsName + '"' + ' WHERE "EquipmentName" = ? ';
                var rs = conn.executeQuery(query, viewData.EquipmentName);
                var body = [];
                for (var i = 0; i < rs.length; i++) {
                    body[i] = rs[i];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(body));
                break;
            case "GETDCS":
                var tablename = "UDA." + dcsName
                var SelectQuery = selectQueryByTimeStampServices.TimeStampselectQuery(tablename,schemaName,cdsName)
                var conn = $.hdb.getConnection();
                var query = SelectQuery + 'FROM "'+schemaName+'"."UDA.'+ dcsName + '"' + ' WHERE "UnitKey" = ? and "EquipmentName"= ?';
                var rs = conn.executeQuery(query, viewData.UnitKey, viewData.EquipmentName);
                var body = [];
                for (var i = 0; i < rs.length; i++) {
                    body[i] = rs[i];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(body));
                break;
            case "GETDCSITEM":
                var tablename = "UDA." + dcsName
                var SelectQuery = selectQueryByTimeStampServices.TimeStampselectQuery(tablename,schemaName,cdsName)
                var conn = $.hdb.getConnection();
                var query = SelectQuery + 'FROM "'+schemaName+'"."UDA.' + dcsName + '"' + ' WHERE "UnitKey" = ?';
                var rs = conn.executeQuery(query, viewData.UnitKey);
                var body = [];
                for (var i = 0; i < rs.length; i++) {
                    body[i] = rs[i];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(body));
                break;
            case "GETDCSITEMVALUE":
                var tablename = "UDA." + dcsName
                var SelectQuery = selectQueryByTimeStampServices.TimeStampselectQuery(tablename,schemaName,cdsName)
                var conn = $.hdb.getConnection();
                var query = SelectQuery + 'from "'+schemaName+'"."UDA.'  + dcsName + '" WHERE  "OperationName"=? and "UnitKey" in (select "UnitKey" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" where "UnitNumber"=?)';
                var rs = conn.executeQuery(query, viewData.OperationName, viewData.UnitNumber);
                var body = [];
                for (var i = 0; i < rs.length; i++) {
                    body[i] = rs[i];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(body));
                break;
            case "GET_ALL":
                var tablename = "UDA." + dcsName
                var SelectQuery = selectQueryByTimeStampServices.TimeStampselectQuery(tablename,schemaName,cdsName)
                var conn1 = $.hdb.getConnection();
                var query1 = SelectQuery + 'FROM "'+schemaName+'"."UDA.' + dcsName + '"';
                var rs1 = conn1.executeQuery(query1);
                var body1 = [];
                for (var index = 0; index < rs1.length; index++) {
                    body1[index] = rs1[index];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(body1));
                break;
            case "GETALL":
                var tablename = "UDA." + dcsName
                var SelectQuery = selectQueryByTimeStampServices.TimeStampselectQuery(tablename,schemaName,cdsName)
                var conn = $.hdb.getConnection();
                var query = SelectQuery + 'FROM "'+schemaName+'"."UDA.'  + dcsName + '"' + 'WHERE "Axis" = ? and "OperationName"=? and "UnitKey" in (select "UnitKey" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" where "UnitNumber"=?)';
                var rs1 = conn.executeQuery(query, viewData.Axis, viewData.OperationName, viewData.UnitNumber);
                var body1 = [];
                for (var index = 0; index < rs1.length; index++) {
                    body1[index] = rs1[index];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(body1));
                break;
            default:
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Invalid Cmd"));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + JSON.stringify(body));
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {
   
}