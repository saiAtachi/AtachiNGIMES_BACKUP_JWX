var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var oJSONEntityData = viewData.JSONEntityData;
    var keyData = viewData.KeyData;
    var schemaName = viewData.schemaName;
    var cdsName = viewData.cdsName;
    var registerUserObject = XSDS.$importEntity(schemaName,cdsName+"SupportUserDetails");
    var entityObject = {};
    if (registerUserObject !== null && registerUserObject !== undefined) {
        var oEntityObject = registerUserObject.$get(keyData);
        if (oEntityObject == null && oEntityObject == undefined) {
            var oEntity = {};
            oEntity.UserName = oJSONEntityData.UserName;
            oEntity.UserEmailId = oJSONEntityData.EmailId;
            oEntity.Password = oJSONEntityData.Password;
            oEntity.MobileNumber = oJSONEntityData.Mobile;
            oEntity.PhoneNumber = oJSONEntityData.PhoneNumber;
            var Entity = new registerUserObject(oEntity);
            Entity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("User Register Successfully"));
        } else {
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("UserId Not avalable."));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name=" + registerUserObject);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}