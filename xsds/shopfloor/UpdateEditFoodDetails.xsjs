$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var conn = $.hdb.getConnection();
        var query = "update \"" + viewData.schemaName + "\".\"" + viewData.schemaName + "::" + viewData.cdsName + "EmployeeFoodExpenses\" set \"NameOfTheResturant\"='" + oJSONEntityData.NameOfTheResturant + "',\"BillAmount\"='" + oJSONEntityData.BillAmount + "' where \"Date\"='" + oJSONEntityData.Date + "' and \"FoodType\"='" + oJSONEntityData.FoodType + "' and \"EmployeeName\"='" + oJSONEntityData.EmployeeName + "'";
        conn.executeUpdate(query);
        conn.commit();
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(body));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter" + count);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}