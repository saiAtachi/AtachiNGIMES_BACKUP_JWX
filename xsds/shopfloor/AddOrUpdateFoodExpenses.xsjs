function getNextKey(sequenceName) {
    try {
        var conn = $.db.getConnection();
        conn.prepareStatement("SET SCHEMA \""+schemaName+"\"").execute();
        var pstmt = null;
        pstmt = conn.prepareStatement('SELECT \"'+schemaName+'\".\"'+schemaName+'.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
        var keyValue = '';
        var rs = null;
        if (pstmt != null) {
            rs = pstmt.executeQuery();
            if (rs.next()) {
                keyValue = rs.getInteger(1);
            }
        } else {
            keyValue = 0;
        }
        rs.close();
        pstmt.close();
        return keyValue;
    } catch (exception) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Exception while getting sequence =" + sequenceName + "Exception is " + exception.message);
    }
}

function compareJSONObjects(obj1, obj2) {
    var result = "";
    for (var key1 in obj1) {
        for (var key2 in obj2) {
            if (key1 === key2) {
                // result = result+"["+key1+","+key2+"]";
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
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
        }
    });
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}
var responseBody = "";
var schemaName = "";
var cdsName = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var EmployeeFoodExpensesObject = XSDS.$importEntity(schemaName, cdsName+"EmployeeFoodExpenses", {
            EmployeeFoodExpensesId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::EmployeeFoodExpensesId\""
            }
        });
        if (EmployeeFoodExpensesObject !== undefined && EmployeeFoodExpensesObject !== null) {
            responseBody = responseBody + "5";
            var oEntity = EmployeeFoodExpensesObject.$get(keyData);
            responseBody = responseBody + "5";
            var oEntityCompare = oEntity;
            if (oEntity !== null) {
                if (oEntity.ModificationAllowed !== "FALSE") {
                    var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                    if (changes !== "") {
                        var FoodDataList = {};
                        oEntity.Date = oJSONEntityData.Date;
                        oEntity.FoodType = oJSONEntityData.FoodType;
                        oEntity.NameOfTheResturant = oJSONEntityData.NameOfTheResturant;
                        oEntity.BillAmount = oJSONEntityData.BillAmount;
                        oEntity.EmployeeName = oJSONEntityData.EmployeeName;
                        oEntity.ExpensesDataId = oJSONEntityData.ExpensesDataId;
                        oEntity.Status = oJSONEntityData.Status;
                        oEntity.$save();
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify(oEntity.EmployeeFoodExpensesId
                            /* + changes */
                        ));
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify(getEntityKey(keyData)
                            /*
                             * +
                             * changes
                             */
                        ));
                    }
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("This Object used in Shopfloor and Modification Restricted.==> " + getEntityKey(keyData)
                        /*
                         * +
                         * changes
                         */
                    ));
                }
            } else {
                var oEntity = {};
                oEntity = new EmployeeFoodExpensesObject(oJSONEntityData);
                oEntity.$save();
                responseBody = responseBody + "5asdagsvdgvdsgv";
                //var object={CustomerName:oJSONEntityData.CustomerName};
                //oEntity.CustomerKey=object;
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(oEntity.EmployeeFoodExpensesId));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name");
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