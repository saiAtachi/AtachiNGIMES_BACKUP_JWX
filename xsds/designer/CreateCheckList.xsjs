// this function is use to get modeltransaction id.
var responseBody = null;
var schemaName = "";
var cdsName    = "";
var ModelTransaction="";
var CheckListDataObject="";
var ContextObject="";

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;


// this function is use to get entity key.
function getEntityKey(obj1) {
    var result = "";
    for (var key in obj1) {
        if (result === "") result = result + obj1[key];
        else result = result + "__" + obj1[key];
    }
    return result;
}
// this function is use to compare two objects.
function compareJSONObjects(obj1, obj2) {
    var result = "";
    for (var key in obj1) {
        if (obj2[key] != obj1[key]) result = result + key + ' modified from ' + obj2[key] + ' to ' + obj1[key] + ', ';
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
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}

// this function is use to create check list.
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        
         schemaName = viewData.schemaName;
         cdsName    = viewData.cdsName;
         
          ModelTransaction = XSDS.$importEntity(schemaName, cdsName+"ModelTransaction", {
        	    TransactionId: {
        	        $key: "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
        	    }
        	});
        	 CheckListDataObject = XSDS.$importEntity(schemaName, cdsName+"CheckListData");
        	 ContextObject = XSDS.$importEntity(schemaName, cdsName+"Context");
        
        if (CheckListDataObject !== undefined && CheckListDataObject !== null) {
            var oEntity = CheckListDataObject.$get(keyData);
            var oEntityCompare = oEntity;
            if (oEntity !== null) {
                var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                if (changes !== "") {
                    oEntity.$discard();
                    
                    entity = new CheckListDataObject(oJSONEntityData);
                    entity.$save();
                    logModelTransaction("UPDATE", oJSONEntityData, "CREATE_CHECKLISTDATA", "CheckListData", oJSONEntityData.CheckListName, oJSONEntityData.UserId);
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Check List Modified Successfully"));
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("No Changes to Modifiy"));
                }
            } else {
              
                var entity = new CheckListDataObject(oJSONEntityData);
                entity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Object Created Successfully"));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}