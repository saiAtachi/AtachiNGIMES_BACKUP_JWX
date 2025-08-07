var schemaName = "";
var cdsName = "";



function addImportandExportHeader(oJSONEntityData) {
        if (oJSONEntityData !== undefined && oJSONEntityData !== null && oJSONEntityData !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ExportHeader", {
                ExportJobId: {
                    $key:  "\"" + schemaName + "\".\"" + schemaName + ".sequence::ExportAndImportId\""
                }
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var entityObject = new EntityObject(oJSONEntityData);
                entityObject.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(entityObject.ExportJobId);
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Key is null or empty=" + keyData);
        }
    }
function addImportHeader(oJSONEntityData) {
        if (oJSONEntityData !== undefined && oJSONEntityData !== null && oJSONEntityData !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ImportHeader", {
                ImportJobId: {
                    $key:  "\"" + schemaName + "\".\"" + schemaName + ".sequence::ImportId\""
                }
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var entityObject = new EntityObject(oJSONEntityData);
                entityObject.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(entityObject.ImportJobId);
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Key is null or empty=");
        }
    }
function updateUserAttribute(oJSONEntityData) {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ExportHeader");
        if (EntityObject !== undefined && EntityObject !== null) {
            var entityObject = EntityObject.$get({
                ExportJobId: oJSONEntityData.ExportJobId
            });
            entityObject.ExportCompleteTime = oJSONEntityData.ExportCompleteTime;
            entityObject.ExportJobStatus = oJSONEntityData.ExportJobStatus;
            entityObject.ExportFile = oJSONEntityData.ExportFile;
            entityObject.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Export Completed Successfully"));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    }
   
function skipImportHeader(oJSONEntityData) {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ImportDetails");
        if (EntityObject !== undefined && EntityObject !== null) {
            for (var i = 0; i < oJSONEntityData.detailIdList.length; i++) {
                var entityObject = EntityObject.$get({
                    DetailId: oJSONEntityData.detailIdList[i]
                });
                entityObject.ImportType = oJSONEntityData.Status;
                entityObject.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(entityObject.ImportHeaderRef.ImportJobId));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    }

function updateImportHeader(oJSONEntityData) {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ImportHeader");
        if (EntityObject !== undefined && EntityObject !== null) {
            var entityObject = EntityObject.$get({
                ImportJobId: oJSONEntityData.ImportJobId
            });
            entityObject.ImportCompleteTime = oJSONEntityData.ImportCompleteTime;
            entityObject.ImportJobStatus = oJSONEntityData.ImportJobStatus;
            entityObject.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Import Completed Successfully"));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    }
   
function updateExportDetalis(oJSONEntityData) {
        if (oJSONEntityData !== undefined && oJSONEntityData !== null && oJSONEntityData !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ExportDetails", {
                DetailId: {
                    $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ExportDetailsId\""
                }
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var EntityObject1 = XSDS.$importEntity(schemaName, cdsName+"ExportHeader");
                if (EntityObject1 !== undefined && EntityObject1 !== null) {
                    var entityObject1 = EntityObject1.$get({
                        ExportJobId: oJSONEntityData.ExportHeaderRef
                    });
                    var entityObject = new EntityObject();
                    entityObject.RecordId = oJSONEntityData.RecordId;
                    entityObject.RecordType = oJSONEntityData.RecordType;
                    entityObject.ExportHeaderRef = entityObject1;
                    entityObject.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(entityObject.DetailId);
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Invalid Entity Name=" + EntityObject);
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Key is null or empty=");
        }
    }
function updateImportDetalis(oJSONEntityData) {
        if (oJSONEntityData !== undefined && oJSONEntityData !== null && oJSONEntityData !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ImportDetails", {
                DetailId: {
                    $key:  "\"" + schemaName + "\".\"" + schemaName + ".sequence::ImportDetailsId\""
                }
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var EntityObject1 = XSDS.$importEntity(schemaName, cdsName+"ImportHeader");
                if (EntityObject1 !== undefined && EntityObject1 !== null) {
                    var entityObject1 = EntityObject1.$get({
                        ImportJobId: oJSONEntityData.ExportHeaderRef
                    });
                    var entityObject = new EntityObject();
                    entityObject.RecordId = oJSONEntityData.RecordId;
                    entityObject.RecordType = oJSONEntityData.RecordType;
                    entityObject.ImportHeaderRef = entityObject1;
                    entityObject.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(entityObject.DetailId);
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Invalid Entity Name=" + EntityObject);
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Key is null or empty=");
        }
    }
var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var action = viewData.Action;
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var oJSONEntityData = viewData.JSONEntityData;
        switch (action) {
            case "addImportandExportHeader":
                addImportandExportHeader(oJSONEntityData);
                break;
            case "updateImportandExportHeader":
                updateUserAttribute(oJSONEntityData);
                break;
            case "updateExportDetalis":
                updateExportDetalis(oJSONEntityData);
                break;
            case "updateImportDetalis":
                updateExportDetalis(oJSONEntityData);
                break;
            case "addImportHeader":
                addImportHeader(oJSONEntityData);
                break;
            case "updateImportHeader":
                updateImportHeader(oJSONEntityData);
                break;
            case "skipImportHeader":
                skipImportHeader(oJSONEntityData);
                break
            default:
                break;
                
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}