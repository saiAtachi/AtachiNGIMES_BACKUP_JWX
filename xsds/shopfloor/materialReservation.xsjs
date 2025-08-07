$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData 			= JSON.parse(body.asString());
        var schemaName 			= viewData.schemaName;
        var cdsName 			= viewData.cdsName;
        var strtDate = viewData.startDateRtn;
        var endDate = viewData.endDateRtn;
        var sltdPart = viewData.selectedPartVar;
        var zone = viewData.Zone;
        var conn = $.hdb.getConnection();
        if (sltdPart != null && sltdPart != undefined && sltdPart != '') {
            if (strtDate != null && strtDate != undefined && strtDate != '' && endDate != null && endDate != undefined && endDate != '') {
                var query = 'select "PlanOrderNumber","Product.PartName" as PartName ,"Quantity","SemiFinishedPart.PartName" as SFGPartName,"Status","Description",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("ManufacturingDate",\'' + zone + '\')),\' \')"ManufacturingDate", "Shift","FactoryKey.FactoryName" as FactoryName,"CustomerKey.CustomerName" as CustomerName from "'+schemaName+'"."'+schemaName+'::'+cdsName+'PlanOrder" as a join "'+schemaName+'"."'+schemaName+'::'+cdsName+'Part" as b on a."SemiFinishedPart.PartName"=b."PartName" where a."ManufacturingDate" between to_date(\'' + strtDate + '\', \'MON dd, yyyy\') and to_date(\'' + endDate + '\', \'MON dd, yyyy\') and a."SemiFinishedPart.PartName" = \'' + sltdPart + '\'';
            } else {
                var query = 'select "PlanOrderNumber","Product.PartName" as PartName ,"Quantity","SemiFinishedPart.PartName" as SFGPartName,"Status","Description",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("ManufacturingDate",\'' + zone + '\')),\' \')"ManufacturingDate","Shift","FactoryKey.FactoryName" as FactoryName,"CustomerKey.CustomerName" as CustomerName from "'+schemaName+'"."'+schemaName+'::'+cdsName+'PlanOrder" as a join "'+schemaName+'"."'+schemaName+'::'+cdsName+'Part" as b on a."SemiFinishedPart.PartName"=b."PartName" where a."SemiFinishedPart.PartName" = \'' + sltdPart + '\'';
            }
        } else if (strtDate != null && strtDate != undefined && strtDate != '' && endDate != null && endDate != undefined && endDate != '' && (sltdPart == null || sltdPart == undefined || sltdPart == '')) { //For Meterial Reservation table
            var query = 'select "SemiFinishedPart.PartName" as PartName ,sum("Quantity")as qtysum from "'+schemaName+'"."'+schemaName+'::'+cdsName+'PlanOrder" as a join "'+schemaName+'"."'+schemaName+'::'+cdsName+'Part" as b on a."SemiFinishedPart.PartName"=b."PartName" where a."ManufacturingDate" between to_date(\'' + strtDate + '\', \'MON dd, yyyy\') and to_date(\'' + endDate + '\', \'MON dd, yyyy\') group by a."SemiFinishedPart.PartName"';
        } else {
            var query = 'select "SemiFinishedPart.PartName" as PartName ,sum("Quantity")as qtysum from "'+schemaName+'"."'+schemaName+'::'+cdsName+'PlanOrder" as a join "'+schemaName+'"."'+schemaName+'::'+cdsName+'Part" as b on a."SemiFinishedPart.PartName"=b."PartName" group by a."SemiFinishedPart.PartName"';
        }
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