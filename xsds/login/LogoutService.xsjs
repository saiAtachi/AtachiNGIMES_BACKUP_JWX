var responseBody = '';
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var keyData = viewData.KeyData;
        var SessionId = viewData.SessionId;
        var userName = viewData.userName;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var timeStampUTC = new Date();
        var sEntityName = ["ApplicationUser", "LoginSessionDetails"];
        for (var i = 0; i < sEntityName.length; i++) {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName[i], {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                if (sEntityName[i] === "ApplicationUser") {
                    var oEntity = EntityObject.$get({
                        UserId: userName
                    });
                    if (oEntity !== null) {
                        oEntity.LoginStatus = "INACTIVE";
                        oEntity.LiveFlag = "FALSE";
                        oEntity.$save();
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Application User Inactive " + oEntity));
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Session Logout Failed"));
                    }
                }
                if (sEntityName[i] === "LoginSessionDetails") {
                    var oEntity = EntityObject.$get({
                        SessionId: SessionId
                    });
                    if (oEntity !== null) {
                        oEntity.LastLogoutTime = timeStampUTC;
                        oEntity.$save();
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Logout Success"));
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Session Logout Failed"));
                    }
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name");
            }
        }
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}