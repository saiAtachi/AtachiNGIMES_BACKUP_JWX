var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName = "";
var cdsName = "";
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        if (viewData !== undefined && viewData !== null) {
            schemaName = viewData.schemaName;
            cdsName = viewData.cdsName;
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + "DMSAccesstoken", {});
            var RecordAval = EntityObject.$find({
                Status: "Active"
            })
            if (RecordAval == null) {
                var DMSEntity = {}
                DMSEntity.creation_time = new Date()
                DMSEntity.last_modified_time = new Date()
                DMSEntity.access_token = viewData.access_token
                DMSEntity.refresh_token = viewData.refresh_token
                DMSEntity.Status = "Active"
                var DMSEntityObj = new EntityObject(DMSEntity)
                DMSEntityObj.$save()
            } else {
                RecordAval.last_modified_time = new Date()
                RecordAval.access_token = viewData.access_token
                RecordAval.refresh_token = viewData.refresh_token
                RecordAval.$save()
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Data insertion/Updated success.", +RecordAval));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name=");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}