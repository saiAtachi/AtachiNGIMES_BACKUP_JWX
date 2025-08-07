var responseBody = '';
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var keyData = viewData.KeyData;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var EntityObject = XSDS.$importEntity(schemaName, cdsName+ sEntityName, {}, {
            $schemaName: schemaName
        });
        if (EntityObject !== undefined && EntityObject !== null) {
            var oEntity = EntityObject.$get(keyData);
            if (oEntity !== null) {
                oEntity.LoginStatus = "ACTIVE";
                oEntity.LiveFlag = "TRUE";
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("LoginStatus Success" + oEntity));
            } else {
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("LoginStatus Success"));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name");
        }
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}