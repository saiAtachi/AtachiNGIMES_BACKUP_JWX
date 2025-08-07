// this function is use to get entity key.
function getEntityKey(obj1) {
    var result = "";
    for (var key in obj1) {
        if (result === "") result = result + obj1[key];
        else result = result + "__" + obj1[key];
    }
    return result;
}
// this function is use to create modeltransaction.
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
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
        }
    });
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}

// this function is use to create DCS Attribute.
var responseBody = null;
var schemaName = "";
var cdsName    = "";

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
         cdsName    = viewData.cdsName;
        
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
                    var oEntityQuery = EntityObjectAttr.$query();
                    oEntityQuery = oEntityQuery.$where(EntityObjectAttr.DcsName.$eq(keyData.DcsName));
                    oEntityQuery = oEntityQuery.$project({
                        DcsName: true,
                        AttributeName: true
                    });
                    var DCSAttrObjects = oEntityQuery.$execute();
                    for (var index = 0; index < DCSAttrObjects.length; index++)
                    	EntityObjectAttr.$get(DCSAttrObjects[index]).$discard();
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