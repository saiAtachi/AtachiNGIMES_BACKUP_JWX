var responseBody = "";
function isFileUploaderEntity(entity) {
        if (entity.headers) {
            var i;
            var fileName = null;
            for (i = 0; i < entity.headers.length; i++) {
                if (entity.headers[i].name && (entity.headers[i].name === "~content_filename")) {
                    fileName = entity.headers[i].value;
                }
            }
            return fileName;
        }
        return null;
    }
function getFile() {
        var workInsJson = {};
        try {
            var contents = null;
            var fileName = "";
            var type = "";
            var workInsName = "";
            var schemaName = "";
            var cdsName = "";
            var i;
            for (i = 0; i < $.request.entities.length; i++) {
                fileName = isFileUploaderEntity($.request.entities[i]);
                if (fileName !== null && fileName !== undefined) {
                    type = $.request.entities[i].contentType;
                    contents = $.request.entities[i].body.asArrayBuffer();
                    break;
                }
            }
            for (i = 0; i < $.request.parameters.length; ++i) {
                if ($.request.parameters[i].name === "WorkInstructionName") {
                    workInsName = $.request.parameters[i].value;
                    break;
                }
                else  if ($.request.parameters[i].name === "schemaName") {
                	schemaName = $.request.parameters[i].value;
                    break;
                }
                else if ($.request.parameters[i].name === "cdsName") {
                	cdsName = $.request.parameters[i].value;
                    break;
                }
            }
            workInsJson.FileType = type;
            workInsJson.FileData = contents;
            workInsJson.FileName = fileName;
            workInsJson.cdsName = cdsName;
            workInsJson.schemaName = schemaName;
            
            workInsJson.WorkInstructionName = workInsName;
            responseBody = responseBody + "PARAMETER=" + JSON.stringify(workInsJson);
        } catch (e) {
            throw "Failed to upload file: EXCEPTION=" + e.message;
        }
        return workInsJson;
    }
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var jsonObj = getFile();
    
    var cdsName = jsonObj.cdsName;
    var schemaName = jsonObj.schemaName;
    
    var sEntityName = "WorkInstruction";
    
    if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
            $schemaName: schemaName
        });
        var keyData = {
            WorkInstructionName: jsonObj.WorkInstructionName
        };
        if (EntityObject !== undefined && EntityObject !== null) {
            var oEntity = EntityObject.$get(keyData);
            if (jsonObj.FileName !== "") {
                if (oEntity !== null && jsonObj.FileName !== "") {
                    oEntity.FileType = jsonObj.FileType;
                    oEntity.FileData = jsonObj.FileData;
                    oEntity.FileName = jsonObj.FileName;
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("File uploaded successfully for " + jsonObj.WorkInstructionName));
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("This WorkInstruction does not exist");
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("File was not uploaded.");
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Name is null or empty");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}