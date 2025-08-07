var schemaName = "";
var cdsName = "";
function checkAdminUserAvalibility() {
    var oAdminUser = ApplicationUser.$get({
        UserId: 'admin'
    });
    if (oAdminUser === null) {
        var oModelTran = logModelTransaction("CREATE", {}, "", "ApplicationUser", {}, "SYSTEM");
        oAdminUser = new ApplicationUser({
            FirstName: 'Admin',
            LastName: 'User',
            UserId: 'admin',
            EmailId: 'admin@atachisystem.com',
            Password: 'Landing2112',
            ModelTransactions: oModelTran
        });
        oAdminUser.$save();
        return true;
    }
    return true;
}

function logModelTransaction(actionName, oJSONEntityData, changeDesc, entityName, entityKey, sessionUser) {
    var oJSONTranData = {};
    oJSONTranData.MethodName = actionName;
    oJSONTranData.TransactionName = actionName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.InputParameters = JSON.stringify(oJSONEntityData);
    oJSONTranData.ChangedBy = sessionUser;
    oJSONTranData.ChangeDescription = changeDesc;
    oJSONTranData.EntityName = entityName;
    oJSONTranData.EntityKey = "admin";
    var ModelTransaction = XSDS.$importEntity(schemaName, cdsName+"ModelTransaction", {
        TransactionId: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
        }
    });
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}

function createLoginSessionData() {
    var timeStampUTC = new Date();
    var oLoginSession = new LoginSessionDetails({
        UserId: loginJsonData.UserId,
        CreationTime: timeStampUTC,
        LastLoginTime: timeStampUTC,
        LastLogoutTime: timeStampUTC
    });
    oLoginSession.$save();
    return "Login Success;" + oLoginSession.SessionId;
}

function validateUser() {
    if (checkAdminUserAvalibility()) {
        var oUser = ApplicationUser.$get({
            UserId: loginJsonData.UserId
        });
        var oSupportUser = SupportDetailsUser.$get({
            UserName: loginJsonData.UserId,
        });
        if (oUser === null && oSupportUser === null) {
            responseBody = 'Login Failed: invalid user id';
        } else if (oUser !== null) {
            if (oUser.Password === loginJsonData.Password) {
                if (oUser.LoginStatus === "ACTIVE" || oUser.LoginStatus === "INACTIVE" || oUser.LoginStatus === undefined) {
                    responseBody = createLoginSessionData();
                } else {
                    responseBody = 'Your last session is active and Please wait for 3 mins and try again.';
                }
            }
        } else if (oSupportUser !== null) {
            if (oSupportUser.Password === loginJsonData.Password) {
                if (oSupportUser.ActivationStatus === "ACTIVE" || oSupportUser.ActivationStatus === "INACTIVE" || oSupportUser.ActivationStatus === undefined) {
                    responseBody = createLoginSessionData();
                } else {
                    responseBody = 'Your last session is active and Please wait for 3 mins and try again.';
                }
            }
        } else {
            responseBody = 'Login Failed: invalid password';
        }
        $.response.status = $.net.http.OK;
        $.response.setBody(JSON.stringify(responseBody));
    }
}

function authenticateUser() {
    var oUser = ApplicationUser.$get({
        UserId: loginJsonData.UserId,
    });
    if (oUser === null) {
        responseBody = 'Login Failed: invalid user id';
    } else if (oUser.Password === loginJsonData.Password) {
        responseBody = 'loginSuccess';
    } else {
        responseBody = 'Login Failed: invalid password';
    }
    $.response.status = $.net.http.OK;
    $.response.setBody(JSON.stringify(responseBody));
}
var responseBody = '';
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
	
    var body = $.request.body.asString();
    var loginJsonData = JSON.parse(body);
    schemaName = loginJsonData.schemaName;
    cdsName = loginJsonData.cdsName;
    var LoginSessionDetails = XSDS.$importEntity(schemaName, cdsName+"LoginSessionDetails", {
        SessionId: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::loginSessionId\""
        }
    });
    var ApplicationUser = XSDS.$importEntity(schemaName, cdsName+"ApplicationUser", {}, {
        $schemaName: schemaName
    });
    var SupportDetailsUser = XSDS.$importEntity(schemaName, cdsName+"SupportUserDetails", {}, {
        $schemaName: schemaName
    });
    if (loginJsonData.ESign !== undefined && loginJsonData.ESign !== null && loginJsonData.ESign === true) {
        authenticateUser();
    } else {
        validateUser();
    }
} catch (exception) {
    responseBody = 'Exception in XSDS' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}