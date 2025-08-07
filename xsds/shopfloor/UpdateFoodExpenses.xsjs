// creating entity objects.
var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var EmployeeFoodExpensesObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "EmployeeFoodExpenses", {
            EmployeeFoodExpensesId: {
                $key: "\"" + viewData.schemaName + "\".\"" + viewData.schemaName + ".sequence::EmployeeFoodExpensesId\""
            }
        });
        var EmployeeFoodTempObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "FoodDataTemp", {
            FoodDataTempId: {
                $key: "\"" + viewData.schemaName + "\".\"" + viewData.schemaName + ".sequence::FoodDataTempId\""
            }
        });
        var FoodDataTemp = viewData.FoodData;
        var employ = viewData.EmployeeName;
        var ExpensesDataId = viewData.ExpensesDataId;
        var Status = viewData.Status;
        for (var i = 0; i < FoodDataTemp.length; i++) {
            var oEntity1 = EmployeeFoodExpensesObject.$get({
                EmployeeFoodExpensesId: FoodDataTemp[i].EmployeeFoodExpensesId
            });
            oEntity1.Status = Status;
            oEntity1.ExpensesDataId = ExpensesDataId;
            oEntity1.$save();
        }
        responseBody = responseBody + "expenses created ";
        responseBody = responseBody + "its working created in  ";
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(oEntity1.EmployeeFoodExpensesId));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + ' [' + exception.message + ']';
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}