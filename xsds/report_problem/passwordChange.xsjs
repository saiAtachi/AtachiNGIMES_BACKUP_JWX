var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    var viewData 			= JSON.parse(body.asString());
    var oJSONEntityData 	= viewData.JSONEntityData;
    var keyData 			= viewData.KeyData;
    var schemaName 			= viewData.schemaName;
    var cdsName 			= viewData.cdsName;
    var supportUserDetailsObject = XSDS.$importEntity(schemaName, cdsName+"SupportUserDetails");
    var entityObject = {};
    if (supportUserDetailsObject !== null && supportUserDetailsObject !== undefined) {
        var oEntity = supportUserDetailsObject.$get(keyData);
        if (oEntity != "" && oEntity != null) {
            var oUser = supportUserDetailsObject.$get(keyData);
            if (oUser.Password === oJSONEntityData.Password) {
                oEntity.Password = oJSONEntityData.newPassword;
                oEntity.$save();
                $.response.status = $.net.http.OK;
                responseBody = 'Password Change Successfully';
                $.response.setBody(JSON.stringify(responseBody));
            } else {
                $.response.status = $.net.http.OK;
                responseBody = 'invalid Old Password';
                $.response.setBody(JSON.stringify(responseBody));
            }
        } else {
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("User Id not Exits."));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name=" + supportUserDetailsObject);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}