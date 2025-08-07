// creating entity objects.
var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var EmployeeTravelExpensesObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "EmployeeTravelExpenses", {
            EmployeeTravelExpensesId: {
                $key: "\"" + viewData.schemaName + "\".\"" + viewData.schemaName + ".sequence::EmployeeTravelExpensesId\""
            }
        });
        var EmployeeTravelTempObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "TravelDataTemp", {
            TravelDataTempId: {
                $key: "\"" + viewData.schemaName + "\".\"" + viewData.schemaName + ".sequence::TravelDataTempId\""
            }
        });
        //responseBody=responseBody+"objects created"+TravelData+"foodData"+TravelData;
        var TravelDataTemp = viewData.TravelData;
        var employ = viewData.EmployeeName;
        var ExpensesDataId = viewData.ExpensesDataId;
        var Status = viewData.Status;
        for (var i = 0; i < TravelDataTemp.length; i++) {
            var oEntity1 = EmployeeTravelExpensesObject.$get({
                EmployeeTravelExpensesId: TravelDataTemp[i].EmployeeTravelExpensesId
            });
            oEntity1.Status = Status;
            oEntity1.ExpensesDataId = ExpensesDataId;
            oEntity1.$save();
        }
        responseBody = responseBody + "expenses created ";
        responseBody = responseBody + "its working created in  ";
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(oEntity1.EmployeeTravelExpensesId));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + ' [' + exception.message + ']';
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}