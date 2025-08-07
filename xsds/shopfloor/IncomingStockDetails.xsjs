$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData 			= JSON.parse(body.asString());
        var schemaName 			= viewData.schemaName;
        var cdsName 			= viewData.cdsName;
        var conn 				= $.hdb.getConnection();
        if (viewData.Cmd == 'Filter') {
            var query = 'Select "PartNumber" , "PONumber" ,"BatchNumber", "ActualQuantity" , "ReceivedQuantity", "TotalQuantity", "RejectedQuantity","LossQuantity","SupplierName","TransporterName" from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'MaterialMaster" WHERE "PartNumber" like  ' + '\'' + viewData.PartNumber + '%\'';
            var rs = conn.executeQuery(query);
        } else {
            var query = 'Select "PartNumber" , "PONumber" ,"BatchNumber", "ActualQuantity" , "ReceivedQuantity", "TotalQuantity", "RejectedQuantity","LossQuantity","SupplierName","TransporterName" from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'MaterialMaster" ';
            var rs = conn.executeQuery(query);
        }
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