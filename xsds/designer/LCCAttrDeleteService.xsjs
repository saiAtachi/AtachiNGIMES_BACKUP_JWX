  var schemaName = "";
  var cdsName = "";


function getEntityKey(obj1) {
        var result = "";
        for (var key in obj1) {
            if (result === "") result = result + obj1[key];
            else result = result + "__" + obj1[key];
        }
        return result;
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
        oJSONTranData.EntityKey = getEntityKey(entityKey);
        var ModelTransaction = XSDS.$importEntity(schemaName, cdsName+"ModelTransaction", {
            TransactionId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::modelTransactionId\""
            }
        });
        var modelTransObject = new ModelTransaction(oJSONTranData);
        modelTransObject.$save();
        return modelTransObject;
    }
var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var keyData = viewData.KeyData;
        var sessionUser = viewData.SessionUser;
         schemaName = viewData.schemaName;
         cdsName = viewData.cdsName;
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            var EntityObjectAttr = XSDS.$importEntity(schemaName, cdsName + sEntityName + "Attribute", {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntity = EntityObject.$get(keyData);
                if (oEntity !== null) {
                    var oEntityValue = EntityObjectAttr.$findAll({
                        LccName: keyData.LccName
                    });
                    for (var index = 0; index < oEntityValue.length; index++) EntityObjectAttr.$get(oEntityValue[index]).$discard();
                    oEntity.$discard();
                    var oModelTran = logModelTransaction("DELETE", keyData, "", sEntityName, keyData, sessionUser);
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Object Deleted Successfully"));
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Object Not Exist"));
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