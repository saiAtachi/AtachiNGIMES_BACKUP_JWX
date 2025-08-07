var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
        var ConfigAttrObject = XSDS.$importEntity(schemaName, cdsName+"ConfigurationAttributes", {}, {
            $schemaName: schemaName
        });
        var ConfigValuesObject = XSDS.$importEntity(schemaName, cdsName+"ConfigurationValues", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::ConfigValuesId\""
            }
        });
        if (ConfigValuesObject !== undefined && ConfigValuesObject !== null) {
            var key = {
                ConfigurationName: oJSONEntityData.ConfigurationName,
                EntityName: oJSONEntityData.EntityName,
                ConfigurationAttribute: {
                    AttributeType: oJSONEntityData.AttributeType,
                    EntityType: oJSONEntityData.EntityType
                }
            };
            var oConfigValues = ConfigValuesObject.$find(key);
            if (oConfigValues !== null) {
                oConfigValues.AttributeValues = oJSONEntityData.AttributeValues;
                oConfigValues.$save();
                responseBody = true;
            } else {
                responseBody = false;
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(responseBody));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name");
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