var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var condition = viewData.Conditin;
        var orderBy = viewData.OrderBy;
        var projection = viewData.Projection;
        var limit = viewData.Limit;
        var TimeZone = viewData.TimeZone;
        var Zone = viewData.Zone;
        var udpateCondition = viewData.udpateConditin;
        var ticketNum = viewData.ticketNum;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var conn = $.hdb.getConnection();
        Zone = "\'" + Zone + "\'";
        if (condition != null && condition != undefined && condition != '') {
            condition = "%" + condition + "%";
            var query = "select \"SolutionID\",\"SolutionNumber\",\"TicketID\",\"Discription\",\"Status\",\"Priority\",\"ResolvedBy\",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (\"ResolvedDateTime\", " + Zone + ")),\'.\') \"ResolvedDateTime\",\"ApplicableServers\",TO_NCLOB(\"LargeComments\") as  LargeComments from \"" + schemaName + "\".\"Solution\" where \"SolutionNumber\" like ('" + condition + "')";
            query = query + " or \"Discription\" like ('" + condition + "') or \"TicketID\" like ('" + condition + "') or \"Status\" like ('" + condition + "') or \"Priority\" like ('" + condition + "') or \"ResolvedBy\" like ('" + condition + "') or TO_NCLOB(\"LargeComments\") like ('" + condition + "')  order by \"TicketID\" ";
        } else if (udpateCondition != null && udpateCondition != undefined && udpateCondition != '') {
            var query = "select \"SolutionID\",\"SolutionNumber\",\"TicketID\",\"Discription\",\"Status\",\"Priority\",\"ResolvedBy\",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (\"ResolvedDateTime\", " + Zone + ")),\'.\') \"ResolvedDateTime\",\"ApplicableServers\",TO_NCLOB(\"LargeComments\") as  LargeComments from \"" + schemaName + "\".\"Solution\" where \"SolutionID\" ='" + udpateCondition + "' order by \"SolutionID\" ";
        } else {
            var query = "select \"SolutionID\",\"SolutionNumber\",\"TicketID\",\"Discription\",\"Status\",\"Priority\",\"ResolvedBy\",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (\"ResolvedDateTime\", " + Zone + ")),\'.\') \"ResolvedDateTime\",\"ApplicableServers\",TO_NCLOB(\"LargeComments\") as  LargeComments from \"" + schemaName + "\".\"Solution\" order by \"TicketID\""; //   
        }
        if (ticketNum != null && ticketNum != undefined && ticketNum != '') {
            var query = "select \"SolutionID\" from \"" + schemaName + "\".\"Solution\" where \"TicketID\"='" + ticketNum + "'"; //
        }
        var rs = conn.executeQuery(query);
        var body = [];
        for (var i = 0; i < rs.length; i++) {
            body[i] = rs[i];
        }
        
        $.response.setBody(JSON.stringify(body));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}