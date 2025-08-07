var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var KepwareSmsTagValue = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.KepwareSmsTagValueData");
try {
    var conObj = null;
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var data = {};
    var TagName = viewData.TagName;
    var LowerLimit = viewData.LowerLimit;
    var UpperLimit = viewData.UpperLimit;
    var TagValue = viewData.TagValue;
    var action = viewData.action;
    var KepUpdObj = KepwareSmsTagValue.$get({
        TagName: TagName
    });
    if (action == "Add/Update") {
        if (KepUpdObj != null) {
            KepUpdObj.LowerLimit = viewData.LowerLimit;
            KepUpdObj.UpperLimit = viewData.UpperLimit;
            KepUpdObj.TagValue = viewData.TagValue;
            KepUpdObj.$save();
        } else {
            data.TagName = viewData.TagName;
            data.LowerLimit = viewData.LowerLimit;
            data.UpperLimit = viewData.UpperLimit;
            data.TagValue = viewData.TagValue;
            var KepObj = new KepwareSmsTagValue(data);
            KepObj.$save();
        }
    } else KepUpdObj.$discard();
    $.response.status = $.net.http.CREATED;
    responseBody = responseBody + 'Data inserting/updated into table KepwarePLCTagFieldData of DevelopersPack is success.';
    $.response.setBody(JSON.stringify(responseBody));
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}