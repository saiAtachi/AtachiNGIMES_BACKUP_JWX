var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var ImportDetails ="";

function updateImportType(detailId) {
    try {
        var importObject = ImportDetails.$get({
            DetailId: detailId
        });
        importObject.ImportType = "REPLACED";
        importObject.$save();
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    } finally {}
}
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
         ImportDetails = XSDS.$importEntity(schemaName, cdsName+"ImportDetails");
        
        var ConfigValuesObject = XSDS.$importEntity(schemaName, cdsName+"ConfigurationValues", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::ConfigValuesId\""
            }
        });
        for (var index = 0; index < viewData.length; index++) {
            var objRelace = viewData[index];
            var detailsObject = ImportDetails.$get({
                DetailId: objRelace.DetailId
            });
            if (detailsObject !== null) {
                var configValue = detailsObject.RecordId;
                var entityValue = detailsObject.RecordType;
                var configValueArr = configValue.split("..");
                var entityValueArr = entityValue.split("..");
                if (configValueArr.length == 2 && entityValueArr.length == 2) {
                    var configName = configValueArr[1];
                    var entityName = configValueArr[0];
                    var entityType = entityValueArr[0];
                    var attributeName = entityValueArr[1];
                    var configValues = ConfigValuesObject.$find({
                        ConfigurationName: configName,
                        EntityName: entityName,
                        ConfigurationAttribute: {
                            EntityType: entityType,
                            AttributeName: attributeName
                        }
                    });
                    if (configValues !== null) {
                        configValues.AttributeValues = objRelace.AttributeValue;
                        configValues.$save();
                        updateImportType(objRelace.DetailId);
                    }
                }
            }
        }
        if (configValues !== null) {
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Selected Configurations Replaced Successfully."));
        } else {
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify({
                ConfigurationName: configName,
                EntityName: entityName,
                ConfigurationAttribute: {
                    EntityType: entityType,
                    AttributeName: attributeName
                }
            }));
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