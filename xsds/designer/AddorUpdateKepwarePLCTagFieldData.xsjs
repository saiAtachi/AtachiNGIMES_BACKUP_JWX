var responseBody = "";

$.import("sap.hana.xs.libs.dbutils", "xsds");

var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

var KepwarePLCFieldDataObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.KepwarePLCFieldData", {
	TagID : {
		$key : "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::KepwarePLCTagFieldDataTagID\""
	}
});

var RuleDataObject= XSDS.$importEntity("AtachiNGIMES","CDSAtachiNGIMES.Rule",{}, {
	$schemaName : "AtachiNGIMES"});


var KepwarePLCBrowseDataObject= XSDS.$importEntity("AtachiNGIMES","CDSAtachiNGIMES.KepwarePLCData",{}, {
	$schemaName : "AtachiNGIMES"});


try {
	 
	var conObj = null;
	var body = $.request.body;
	var viewData = JSON.parse(body.asString());
	var data={};
 	var TagName = viewData.PLCTagName;
 	var Description = viewData.Description;
 	var LowerLimit = viewData.lowerLimit;
 	var UpperLimit = viewData.UpperLimit;
 	var RuleName   = viewData.Rule;
 	var Persit = viewData.Persit ;
 	var query = KepwarePLCFieldDataObject.$query().$where( KepwarePLCFieldDataObject.TagName.$eq(TagName) );
    var result  = query.$execute();
    
    // Query Added to differentiate the running system---Description the system name
     var browsequery = KepwarePLCBrowseDataObject.$query().$where( KepwarePLCBrowseDataObject.TagName.$eq(TagName) );
     var browseresult  = browsequery.$execute();
	
     if(result.length>0)
	{
			var Keydata =  result[0].TagID;
			var KepUpdObj = KepwarePLCFieldDataObject.$get({TagID : Keydata});
			KepUpdObj.Description = viewData.Description;
			KepUpdObj.Source = 'Kepware';
			KepUpdObj.LowerLimit = viewData.lowerLimit;
			KepUpdObj.UpperLimit = viewData.UpperLimit;
			KepUpdObj.Rulekey = RuleDataObject.$get({RuleName:RuleName});
			KepUpdObj.Persit = viewData.Persit ;
			KepUpdObj.TagType = browseresult[0].Description;
			KepUpdObj.$save();
	}
	else
		{
		data.creation_time = new Date();
		data.TagName   = viewData.PLCTagName;
		data.Description = viewData.Description;
		data.Source = 'Kepware';
		data.LowerLimit = viewData.lowerLimit;
		data.UpperLimit = viewData.UpperLimit;
		data.Rulekey = RuleDataObject.$get({RuleName:RuleName});
		data.Persit = viewData.Persit ;
		data.TagType = browseresult[0].Description;
    	var KepObj = new KepwarePLCFieldDataObject(data);
    	KepObj.$save();
		}
		
	 $.response.status = $.net.http.CREATED;
		responseBody= responseBody+'Data inserting/updated into table KepwarePLCTagFieldData of DevelopersPack is success.';
		$.response.setBody(JSON.stringify(responseBody));
	

} catch (exception) {
	responseBody = responseBody + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

} finally {

}

