var schemaName = "";
var cdsName = "";



function compareJSONObjects(obj1, obj2) {
    var result = "";
    for (var key1 in obj1) {
        for (var key2 in obj2) {
            if (key1 === key2) {
                if (obj2[key2] != obj1[key1]) result = " [" + result + key1 + ' modified from ' + obj2[key2] + ' to ' + obj1[key1] + ', ';
            }
        }
    }
    if (result == "") {
        return result;
    } else {
        return result + " ] ";
    }
}

function getEntityKey(obj1) {
    var result = "";
    for (var key in obj1) {
        if (result === "") result = result + obj1[key];
        else result = result + "__" + obj1[key];
    }
    return result;
}

function logModelTransaction(actionName, changeDesc, entityName, entityKey, sessionUser) {
    var oJSONTranData = {};
    oJSONTranData.MethodName = actionName;
    oJSONTranData.TransactionName = actionName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.InputParameters = body.asString();
    oJSONTranData.ChangedBy = sessionUser;
    oJSONTranData.ChangeDescription = changeDesc;
    oJSONTranData.EntityName = entityName;
    oJSONTranData.EntityKey = getEntityKey(entityKey);
    var ModelTransaction = XSDS.$importEntity(schemaName, cdsName+"ModelTransaction", {
        TransactionId: {
            $key:  "\"" + schemaName + "\".\"" + schemaName + ".sequence::modelTransactionId\""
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
        var oJSONEntityData12 = viewData.JSONEntityData;
        var DesignerHierarchyTyp = viewData.DesignerHierarchyType;
        var DesignerHierarchyNam = viewData.DesignerHierarchyName;
         schemaName = viewData.schemaName;
         cdsName = viewData.cdsName;
        responseBody = responseBody + " Start: " + sEntityName;
        responseBody = responseBody + " Start1: " + oJSONEntityData12;
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {
                NodeID: {
                    $key:  "\"" + schemaName + "\".\"" + schemaName + ".sequence::DesignerHierarchyFlow\""
                }
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oJSONEntityData1 = {};
                oJSONEntityData1.DesignerHierarchyName = DesignerHierarchyNam;
                oJSONEntityData1.DesignerHierarchyType = DesignerHierarchyTyp;
                oJSONEntityData1.JSONHierarchyRecord = oJSONEntityData12.toString();
                responseBody = responseBody + " Start3: ";
                var newEntity = new EntityObject(oJSONEntityData1);
                responseBody = responseBody + " Start4: ";
                newEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(responseBody));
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
    responseBody = responseBody + ' [' + exception.message + ']';
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}