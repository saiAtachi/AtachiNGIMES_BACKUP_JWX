// this function is use to upload entity.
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
// this function is use to get file.
function getFile() {
    var bmrItemJson = {};
    try {
        var contents = null;
        var fileName = "";
        var type = "";
        var bmrItmName = "";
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
            if ($.request.parameters[i].name === "BmrItemName") {
                bmrItmName = $.request.parameters[i].value;
                break;
            }
        }
        bmrItemJson.FileType = type;
        bmrItemJson.FileData = contents;
        bmrItemJson.FileName = fileName;
        bmrItemJson.BmrItemName = bmrItmName;
        responseBody = responseBody + "PARAMETER=" + JSON.stringify(bmrItemJson);
    } catch (e) {
        throw "Failed to upload file: EXCEPTION=" + e.message;
    }
    return bmrItemJson;
}
// this function is use to create uploaded file.
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
	var schemaName=$.request.parameters.get("schemaName");
	var cdsName=$.request.parameters.get("cdsName");
	
    var jsonObj = getFile();
    var sEntityName = "BmrItem";
    if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
            $schemaName: schemaName
        });
        var keyData = {
            BmrItemName: jsonObj.BmrItemName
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
                    $.response.setBody(JSON.stringify("File1 uploaded successfully for " + jsonObj.BmrItemName));
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("This FileName does not exist");
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("File1 was not uploaded.");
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