var responseBody = "";
var KepwareTagData = {};
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var KepwarePLCDataObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.KepwarePLCData", {
    TagID: {
        $key: "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::KepwarePLCDataTagID\""
    }
});
try {
    var conObj = null;
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    for (var plctagdata = 0; plctagdata < viewData.length; plctagdata++) {
        var TagName = viewData[plctagdata].TagID
        var TagSystem = viewData[plctagdata].Systemname
        KepwareTagData.TagName = TagName;
        var data = {};
        if (conObj === null) {
            conObj = KepwarePLCDataObject.$field('TagName').$not(TagName);
        } else {
            conObj = conObj.$or(KepwarePLCDataObject.$field('TagName').$not(TagName));
        }
        var query = KepwarePLCDataObject.$query().$where(KepwarePLCDataObject.TagName.$eq(TagName));
        //var query = KepwarePLCDataObject.$query().$where(conObj);
        var result = query.$execute();
        if (result.length > 0) {
            var Keydata = result[0].TagID;
            var KepUpdObj = KepwarePLCDataObject.$get({
                TagID: Keydata
            });
            KepUpdObj.LastModifiedTime = new Date();
            KepUpdObj.$save();
        } else {
            data.PublishedTime = new Date();
            data.TagName = TagName;
            data.Description = TagSystem;
            data.Source = 'Kepware';
            data.Status = 'ACTIVE';
            var KepObj = new KepwarePLCDataObject(data);
            KepObj.$save();
        }
        $.response.status = $.net.http.CREATED;
        responseBody = conObj + TagName + responseBody + 'Data inserting/updated into table KepwarePLCTagData of Piramal Glass is success.';
        $.response.setBody(JSON.stringify(responseBody));
    }
} catch (exception) {
    responseBody = responseBody + exception.message+"Hari";
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}