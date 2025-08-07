var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var KepwarePLCTagValueObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.KepwarePLCTagValue", {}, {
    $schemaName: "AtachiNGIMES"
});
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    for (var plctagvaluedata = 0; plctagvaluedata < viewData.length; plctagvaluedata++) {
        var TagValue = viewData[plctagvaluedata].TagValue
        var KeyTagName = viewData[plctagvaluedata].TagName
        var data = {};
        data.last_Modified_time = new Date();
        data.TagValue = TagValue.toString();
        data.TagName = KeyTagName;
        data.creation_time = new Date();
        var KepPLCValueObj = new KepwarePLCTagValueObject(data);
        KepPLCValueObj.$save();
        $.response.status = $.net.http.CREATED;
        responseBody = responseBody + 'Data inserting/updated into table KepwarePLCTagValueReadData of DevelopersPack is success.';
        $.response.setBody(JSON.stringify(responseBody));
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}