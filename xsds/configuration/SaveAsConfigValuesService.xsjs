var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
        var ConfigValuesObject = XSDS.$importEntity(schemaName,cdsName+"ConfigurationValues", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::ConfigValuesId\""
            }
        });
        var newConfigValues = ConfigValuesObject.$find({
            ConfigurationName: viewData.NewConfigurationName,
            EntityName: viewData.NewEntityName
        });
        if (newConfigValues === null) {
            var oConfigValues = ConfigValuesObject.$findAll(viewData.KeyData);
            for (var index = 0; index < oConfigValues.length; index++) {
                var eachConfigValue = oConfigValues[index];
                var newConfigJSON = {};
                newConfigJSON.EntityName = viewData.NewEntityName;
                newConfigJSON.ConfigurationName = viewData.NewConfigurationName;
                newConfigJSON.AttributeValues = eachConfigValue.AttributeValues;
                newConfigJSON.ConfigurationAttribute = eachConfigValue.ConfigurationAttribute;
                var newConfigValue = new ConfigValuesObject(newConfigJSON);
                newConfigValue.$save();
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("New Configuration Created Succssfully."));
        } else {
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("The Selected Configuration Already Exist."));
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