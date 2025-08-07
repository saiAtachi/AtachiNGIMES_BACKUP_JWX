// this function is use to create and update configuration.
var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var configurationName = viewData.ConfigurationName;
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName:schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var cEntity = null;
                var configStatus = EntityObject.$findAll({
                    ConfigurationStatus: "TRUE"
                });
                for (var conf in configStatus) {
                    if (configStatus[conf].ConfigurationName != configurationName) {
                        var oEntity = EntityObject.$get({
                            ConfigurationName: configStatus[conf].ConfigurationName
                        });
                        oEntity.ConfigurationStatus = "FALSE";
                        oEntity.$save();
                        $.response.setBody("Object Sucessfully Created");
                    }
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name");
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Name is null or empty");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}