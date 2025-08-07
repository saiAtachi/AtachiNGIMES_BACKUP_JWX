$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 		= viewData.schemaName;
        var cdsName 		= viewData.cdsName;
        var strtDate = viewData.startDateRtn;
        var endDate = viewData.endDateRtn;
        var shift = viewData.shift;
        var unit = viewData.unit;
        var conn = $.hdb.getConnection();
        if (strtDate != null && strtDate != undefined && strtDate != '' && endDate != null && endDate != undefined && endDate != '') var query = 'select "Equipmentname","PerformSpecks","AVGWt","NoOfCavitiesPlannned","NoOfCavitiesActual","CycteTimeinSec","PSC","PP","ASC","AP","PhysicalWeightsA","PhysicalWeightsB","PhysicalWeightsR","PhysicalWeightsL","NR" from "'+schemaName+'"."'+schemaName+'::'+cdsName+'"DataCollectionSetLog" where "CollectedOn" between to_date(\'' + strtDate + '\', \'MON dd, yyyy\') and to_date(\'' + endDate + '\', \'MON dd, yyyy\') and "Shift" = \'' + shift + '\' and "Unit"=\'' + unit + '\' ';
        var rs = conn.executeQuery(query);
        var body = [];
        for (var i = 0; i < rs.length; i++) {
            body[i] = rs[i];
        }
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(body));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}