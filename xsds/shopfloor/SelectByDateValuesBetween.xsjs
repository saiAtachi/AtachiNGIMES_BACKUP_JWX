$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var conn = $.hdb.getConnection();
        var startDate = viewData.startDate;
        var endDate = viewData.endDate;
        var zone = viewData.Zone;
        var query = 'select y."ProcessStep",y."SetName",y."YcrName",u."UnitNumber",y."BatchNumber.UnitKey",y."CreatedBy",y."CreatedTimeStamp",y."CheckedBy",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (y."\FinishTimeStamp\", \'' + zone + '\')),\'.\')"FinishTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (y."\StartTimeStamp\", \'' + zone + '\')),\'.\')"StartTimeStamp",y."ObsoleteData",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (y."\ObsoletedTimeStamp\", \'' + zone + '\')),\'.\')"ObsoletedTimeStamp",y."PDSObjectID",y."Shift",y."Equipment",b."BomName"from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRBMR\" as y join \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'Unit\" as u on y."BatchNumber.UnitKey" = u."UnitKey" join \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'OrderItem\" as o on u."OrderItemObj.OrderItemKey" = o."OrderItemKey" join \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'Bom\" as b on o."BomKey.BomName" = b."BomName" where y."CreatedTimeStamp" >=? and  y."CreatedTimeStamp" <=?';
        var rs = conn.executeQuery(query, startDate, endDate);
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