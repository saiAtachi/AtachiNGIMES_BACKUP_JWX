// this function is use to compare two object.
function compareJSONObjects(obj1, obj2) {
    var result = "";
    for (var key in obj1) {
        if (obj2[key] != obj1[key]) result = result + key + ' modified from ' + obj2[key] + ' to ' + obj1[key] + ', ';
    }
    return result;
}

// this function is use to get modeltransaction id.
function logModelTransaction(actionName, oJSONEntityData, changeDesc, entityName, entityKey, sessionUser) {
    var oJSONTranData = {};
    oJSONTranData.MethodName = actionName;
    oJSONTranData.TransactionName = actionName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.InputParameters = JSON.stringify(oJSONEntityData);
    oJSONTranData.ChangedBy = sessionUser;
    oJSONTranData.ChangeDescription = changeDesc;
    oJSONTranData.EntityName = entityName;
    oJSONTranData.EntityKey = entityKey.EntityKey;
    var ModelTransaction = XSDS.$importEntity(schemaName, cdsName+"ModelTransaction", {
        TransactionId: {
            $key:  "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
        }
    });
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}
// this function is use to create application attributes.
var responseBody = null;
var schemaName="";
var cdsName="";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var sEntityName1 = viewData.EntityName1;
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        var keyData1 = viewData.KeyData1;
        var sessionUser = viewData.SessionUser;
        
         schemaName = viewData.schemaName;
         cdsName    = viewData.cdsName;
        
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            var EntityObject1 = XSDS.$importEntity(schemaName, cdsName+ sEntityName1, {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null && EntityObject1 !== undefined && EntityObject1 !== null) {
                var oEntity = EntityObject.$get(keyData);
                var oEntity1 = EntityObject1.$get(keyData1);
                var oEntityCompare = oEntity;
                if (oEntity !== null) {
                    var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                    if (changes !== "") {
                        oEntity.$discard();
                       
                        var newEntity = new EntityObject(oJSONEntityData);
                        newEntity.$save();
                        if (oEntity1 !== null) {
                            oEntity1.AttributeSetColumn = newEntity;
                            oEntity1.$save();
                        }
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Object Modified and Saved Successfully"));
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("No Changes to Modifiy"));
                    }
                } else {
                   
                    oEntity = new EntityObject(oJSONEntityData);
                    oEntity.$save();
                    if (oEntity1 !== null) {
                        oEntity1.AttributeSetColumn = oEntity;
                        oEntity1.$save();
                    }
                    EntityObject = null;
                    EntityObject1 = null;
                    oEntity1 = null;
                    oEntity = null;
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Object Created Successfully"));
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
} finally {
    EntityObject = null;
    EntityObject1 = null;
    oEntity1 = null;
    oEntity = null;
}