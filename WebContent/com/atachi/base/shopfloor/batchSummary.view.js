sap.ui.jsview("com.atachi.base.shopfloor.bmrSummary", {
		getControllerName : function() {
			return "com.atachi.base.shopfloor.bmrSummary";
		},
	
	createContent : function(oController) {
		var pdsArrayObject=[];
		var printTempData=null;
		var printAllObjectData=null;
	
		
		layout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1070px',

			widths : [ '120px', '180px', '120px', '180px',
					'120px', '180px', '120px' ]
		});
		var ServerResponse = new sap.ui.commons.TextView({

			design : sap.ui.commons.TextViewDesign.H3
		});
		 
		var ycrTimeLossTable = new sap.ui.table.DataTable(

				{
					width : '4000px',
				
					visibleRowCount :13
				});
	
		
	var batchNumberLabel=new sap.ui.commons.Label({
		text : "Batch Number"
	});	
	var batchNumberTF = new sap.ui.commons.TextField();
	

	 // this variable is use to create label for YCR select Shift.
	shiftLabel = new sap.ui.commons.Label({
							text : "Select Shift:",
							labelFor : "shiftDropbox"
							});
// this variable is use to create reasonCodes select dropdownbox.
shiftDropBox = new sap.ui.commons.DropdownBox({maxPopupItems:8});
shiftDropBox.setPlaceholder("Select Shift");

	
var shiftTemplate = new sap.ui.core.ListItem({
 text : "{shiftNameList>ShiftName}"
});


var shiftComboModel = new sap.ui.model.json.JSONModel();

//this view is use to load the ReasonCode data.	

var oAttributeMapData = {};
oAttributeMapData.EntityName = "Shift";
oAttributeMapData.Projection = {ShiftName:true,StartTime:true,EndTime:true};
oAttributeMapData.schemaName = schemaPackName;
oAttributeMapData.cdsName = cdsName;

$.ajax({
			type : "POST",
			url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(oAttributeMapData),
			dataType : "json",

			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
 shiftComboModel.setData({
	 shiftNameList : data
 });
 console.log('cols-'+shiftComboModel.getJSON());
 sap.ui.getCore().setModel(shiftComboModel,"shiftNameList");
 shiftDropBox.addItem(new sap.ui.core.ListItem({text:"NA"}));
 shiftDropBox.bindItems("shiftNameList>/shiftNameList", shiftTemplate);
 
 console.log('values binded');
}, error : function(response) {
	console.log("Request Failed==>",
			response);
	if (response.responseText
			.indexOf('<html>') == -1)
		ServerResponse
				.setText(JSON
						.stringify(response.responseText));
	else
		ServerResponse
				.setText("Invalid Service Name");
},


		});

	
/*shiftDropBox.attachChange(function(){
if(shiftDropBox.getValue()!="NA"||shiftDropBox.getValue()!=null){


	pdsArrayObject=[];
	var timeLossCols = {
			"cols" : [ 
			           {
				"ColumnName" : "Shift",
				"BindingAttribute" : "Shift"
			}, {
				"ColumnName" : "Batch Number",
				"BindingAttribute" : "BatchNumber/UnitNumber"
			},
			{
				"ColumnName" : "Tube (Item Code)",
				"BindingAttribute" : "BatchNumber/OrderItemObj/PartKey/PartName"
			},
			{
				"ColumnName" : "Product Name",
				"BindingAttribute" : "BatchNumber/OrderItemObj/BomKey/BomName"
			},{
				"ColumnName" : "ProcessStep",
				"BindingAttribute" : "ProcessStep"
			}, {
				"ColumnName" : "Set Name",
				"BindingAttribute" : "SetName"
			}, {
				"ColumnName" : "Ycr Name",
				"BindingAttribute" : "YcrName"
			}, {
				"ColumnName" : "CreatedBy",
				"BindingAttribute" : "CreatedBy"
			},

			{
				"ColumnName" : "CreatedTimeStamp",
				"BindingAttribute" : "CreatedTimeStamp"
			}, {
				"ColumnName" : "CheckedBy",
				"BindingAttribute" : "CheckedBy"
			}, {
				"ColumnName" : "FinishTimeStamp",
				"BindingAttribute" : "FinishTimeStamp"
			}, {
				"ColumnName" : "Start TimeStamp",
				"BindingAttribute" : "StartTimeStamp"
			}, {
				"ColumnName" : "ObsoleteData",
				"BindingAttribute" : "ObsoleteData"
			},
			{
				"ColumnName" : "ObsoletedTimeStamp",
				"BindingAttribute" : "ObsoletedTimeStamp"
			}, 
			
			]
		};
		
	

	var viewData = {};
	viewData.EntityName = "YCRBMR";
	
	
	
	 viewData.Condition = [{ ColumnName : "ProcessStep", Value : SHOPFLOOR_OPERATION_NAME,ConType:"and" },
	                        { ColumnName : "YcrName", Value : "Time Loss",ConType:"and" },
{ ColumnName : "Shift", Value : shiftDropBox.getValue()}];
	
	 
	viewData.Projection = {
			BatchNumber:{UnitNumber:true,OrderItemObj : {BomKey : true,PartKey:true}},
			ProcessStep:true,
			SetName:true,
			YcrName:true,
			CreatedBy:true,
			CreatedTimeStamp:true,
			CheckedBy:true,
			FinishTimeStamp:true,
			StartTimeStamp:true,
			ObsoleteData:true,
			ObsoletedTimeStamp:true,
			PDSObjectID:true,
			Shift:true
			
	};
	viewData.OrderBy = [ {
		ColumnName : "StartTimeStamp",
		Desc : true
	} ];
	$.ajax({
		type : "POST",
		url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
		complete : function(data) {sap.ui.core.BusyIndicator.hide();},
		success : function(data) {
			console.log("TimeLoss===>",data);
			
			
			
		
			var pdsObject={};var dataStore={};
			for(var i=0;i<data.length;i++){
				pdsObject.Id=data[i].PDSObjectID;
				
			}
		pdsArrayObject[pdsArrayObject.length]=pdsObject;
		console.log("PdsObject",pdsArrayObject);
		var commonObject=[];
	
		var newObject=[];
		var flag=true;
		var rowData=[];
		for(var index=0;index<data.length;index++){
		 commonObject=data[index];
		// for(var j=0;j<pdsArrayObject.length;j++){
			 var runtimeData=[];
				var viewData = {};
				viewData.EntityName = "YCRMapping";
				
				viewData.Action = "getTimeLoss";
				viewData.PDSObjectID = data[index].PDSObjectID;
				//viewData.LccName     = LCCValue;
				
				$.ajax({
					type : "POST",
					url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
					async:false,
					contentType : "application/json",
					data : JSON.stringify(viewData),
					dataType : "json",
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
					complete : function(data) {sap.ui.core.BusyIndicator.hide();},
					success : function(childData) {
						
						console.log("Child Object=",childData);
						for(var k=0;k<childData.length;k++){
							commonObject[childData[k].Key]=childData[k].Value;
							console.log("Adding element in Child Object=",childData[k].Key,childData[k].Value);
							if(flag)
								{
								var obj={};
								obj.ColumnName=childData[k].Key;
								obj.BindingAttribute=childData[k].Key;
								
								timeLossCols.cols[timeLossCols.cols.length]=obj;
								}
							
						}
						flag=false;
						newObject[newObject.length]=commonObject;
						console.log("New Object=",commonObject);
					}
				});
						
		// }
		}
		 console.log("newObject=",newObject,timeLossCols);			
		var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
		 ycrTimeLossModel.setData("");
			ycrTimeLossModel.setData({
				timeLossRows : newObject,
				timeLossCols : timeLossCols
			});
			ycrTimeLossTable.setModel(ycrTimeLossModel);

			ycrTimeLossTable.bindAggregation("columns", "/timeLossCols/cols", function(
					sId, oContext) {
				var textTV = new sap.ui.commons.TextView();

				var bindString = oContext.getProperty("BindingAttribute");
				return new sap.ui.table.Column(sId, {
					label : "{ColumnName}",
					template : textTV.bindText(bindString),
					sortProperty : bindString,
					filterProperty : bindString

				});
			});
			ycrTimeLossTable.bindRows("/timeLossRows");
		
		 

			 
			 
		}
	});
	


	
	
	
	
}
	
});
*/


// this variable is use to create label for YCR select .
ycrLabel = new sap.ui.commons.Label({
						text : "Select YCR:",
						labelFor : "ycrDropbox"
						});
//this variable is use to create reasonCodes select dropdownbox.
ycrDropBox = new sap.ui.commons.DropdownBox({maxPopupItems:8});
ycrDropBox.setPlaceholder("Select YCR");


var ycrTemplate = new sap.ui.core.ListItem({
text : "{ycrNameList>YcrName}"
});


var ycrComboModel = new sap.ui.model.json.JSONModel();

//this view is use to load the ReasonCode data.	

var oAttributeMapData = {};
oAttributeMapData.EntityName = "YCR";
oAttributeMapData.Projection = {YcrName:true};
oAttributeMapData.schemaName = schemaPackName;
oAttributeMapData.cdsName = cdsName;
$.ajax({
		type : "POST",
		url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(oAttributeMapData),
		dataType : "json",

		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
ycrComboModel.setData({
 ycrNameList : data
});
console.log('cols-'+ycrComboModel.getJSON());
sap.ui.getCore().setModel(ycrComboModel,"ycrNameList");
ycrDropBox.addItem(new sap.ui.core.ListItem({text:"NA"}));
ycrDropBox.bindItems("ycrNameList>/ycrNameList", ycrTemplate);

console.log('values binded');
}, error : function(response) {
console.log("Request Failed==>",
		response);
if (response.responseText
		.indexOf('<html>') == -1)
	ServerResponse
			.setText(JSON
					.stringify(response.responseText));
else
	ServerResponse
			.setText("Invalid Service Name");
},


	});


ycrDropBox.attachChange(function(){
if(ycrDropBox.getValue()!="NA"||ycrDropBox.getValue()!=null){


pdsArrayObject=[];
var timeLossCols = {
		"cols" : [ 
		           {
			"ColumnName" : "Shift",
			"BindingAttribute" : "Shift"
		}, {
			"ColumnName" : "Batch Number",
			"BindingAttribute" : "BatchNumber/UnitNumber"
		},
		{
			"ColumnName" : "Tube (Item Code)",
			"BindingAttribute" : "BatchNumber/OrderItemObj/PartKey/PartName"
		},
		{
			"ColumnName" : "Product Name",
			"BindingAttribute" : "BatchNumber/OrderItemObj/BomKey/BomName"
		},{
			"ColumnName" : "ProcessStep",
			"BindingAttribute" : "ProcessStep"
		}, {
			"ColumnName" : "Set Name",
			"BindingAttribute" : "SetName"
		}, {
			"ColumnName" : "Ycr Name",
			"BindingAttribute" : "YcrName"
		}, {
			"ColumnName" : "CreatedBy",
			"BindingAttribute" : "CreatedBy"
		},

		{
			"ColumnName" : "CreatedTimeStamp",
			"BindingAttribute" : "CreatedTimeStamp"
		}, {
			"ColumnName" : "CheckedBy",
			"BindingAttribute" : "CheckedBy"
		}, {
			"ColumnName" : "FinishTimeStamp",
			"BindingAttribute" : "FinishTimeStamp"
		}, {
			"ColumnName" : "Start TimeStamp",
			"BindingAttribute" : "StartTimeStamp"
		}, {
			"ColumnName" : "ObsoleteData",
			"BindingAttribute" : "ObsoleteData"
		},
		{
			"ColumnName" : "ObsoletedTimeStamp",
			"BindingAttribute" : "ObsoletedTimeStamp"
		}, 
		
		]
	};
	


var viewData = {};
viewData.EntityName = "YCRBMR";



 viewData.Condition = [/*{ ColumnName : "ProcessStep", Value : SHOPFLOOR_OPERATION_NAME,ConType:"and" },*/
                        { ColumnName : "YcrName", Value : ycrDropBox.getValue(),ConType:"and" },
{ ColumnName : "Shift", Value : shiftDropBox.getValue()}];

 
viewData.Projection = {
		BatchNumber:{UnitNumber:true,OrderItemObj : {BomKey : true,PartKey:true}},
		ProcessStep:true,
		SetName:true,
		YcrName:true,
		CreatedBy:true,
		CreatedTimeStamp:true,
		CheckedBy:true,
		FinishTimeStamp:true,
		StartTimeStamp:true,
		ObsoleteData:true,
		ObsoletedTimeStamp:true,
		PDSObjectID:true,
		Shift:true
		
};
viewData.OrderBy = [ {
	ColumnName : "StartTimeStamp",
	Desc : true
} ];
viewData.schemaName = schemaPackName;
viewData.cdsName = cdsName;
$.ajax({
	type : "POST",
	url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryService.xsjs",

	contentType : "application/json",
	data : JSON.stringify(viewData),
	dataType : "json",

	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
	complete : function(data) {sap.ui.core.BusyIndicator.hide();},
	success : function(data) {
		console.log("TimeLoss===>",data);
		
		
		
	
		var pdsObject={};var dataStore={};
		for(var i=0;i<data.length;i++){
			pdsObject.Id=data[i].PDSObjectID;
			
		}
	pdsArrayObject[pdsArrayObject.length]=pdsObject;
	console.log("PdsObject",pdsArrayObject);
	var commonObject=[];

	var newObject=[];
	var flag=true;
	var rowData=[];
	for(var index=0;index<data.length;index++){
	 commonObject=data[index];
	// for(var j=0;j<pdsArrayObject.length;j++){
		 var runtimeData=[];
			var viewData = {};
			viewData.EntityName = "YCRMapping";
			
			viewData.Action = "getTimeLoss";
			viewData.PDSObjectID = data[index].PDSObjectID;
			//viewData.LccName     = LCCValue;
			viewData.schemaName = schemaPackName;
			viewData.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
				async:false,
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
				complete : function(data) {sap.ui.core.BusyIndicator.hide();},
				success : function(childData) {
					
					console.log("Child Object=",childData);
					for(var k=0;k<childData.length;k++){
						commonObject[childData[k].Key]=childData[k].Value;
						console.log("Adding element in Child Object=",childData[k].Key,childData[k].Value);
						if(flag)
							{
							var obj={};
							obj.ColumnName=childData[k].Key;
							obj.BindingAttribute=childData[k].Key;
							
							timeLossCols.cols[timeLossCols.cols.length]=obj;
							}
						
					}
					flag=false;
					newObject[newObject.length]=commonObject;
					console.log("New Object=",commonObject);
				}
			});
					
	// }
	}
	 console.log("newObject=",newObject,timeLossCols);			
	var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
	 ycrTimeLossModel.setData("");
		ycrTimeLossModel.setData({
			timeLossRows : newObject,
			timeLossCols : timeLossCols
		});
		ycrTimeLossTable.setModel(ycrTimeLossModel);

		ycrTimeLossTable.bindAggregation("columns", "/timeLossCols/cols", function(
				sId, oContext) {
			var textTV = new sap.ui.commons.TextView();

			var bindString = oContext.getProperty("BindingAttribute");
			return new sap.ui.table.Column(sId, {
				label : "{ColumnName}",
				template : textTV.bindText(bindString),
				sortProperty : bindString,
				filterProperty : bindString

			});
		});
		ycrTimeLossTable.bindRows("/timeLossRows");
	
	 

		 
		 
	}
});







}

});
	
	
	
	var searchTimeLossHistoryButton = new sap.ui.commons.Button(
			{
				text : "search",
				style : sap.ui.commons.ButtonStyle.Accept,
				press : function(){
					
					if(batchNumberTF.getValue()!=""){


						pdsArrayObject=[];
						var timeLossCols = {
								"cols" : [ 
								           {
									"ColumnName" : "Shift",
									"BindingAttribute" : "Shift"
								}, {
									"ColumnName" : "Batch Number",
									"BindingAttribute" : "BatchNumber/UnitNumber"
								},
								{
									"ColumnName" : "Tube (Item Code)",
									"BindingAttribute" : "BatchNumber/OrderItemObj/PartKey/PartName"
								},
								{
									"ColumnName" : "Product Name",
									"BindingAttribute" : "BatchNumber/OrderItemObj/BomKey/BomName"
								},{
									"ColumnName" : "ProcessStep",
									"BindingAttribute" : "ProcessStep"
								}, {
									"ColumnName" : "Set Name",
									"BindingAttribute" : "SetName"
								}, {
									"ColumnName" : "Ycr Name",
									"BindingAttribute" : "YcrName"
								}, {
									"ColumnName" : "CreatedBy",
									"BindingAttribute" : "CreatedBy"
								},

								{
									"ColumnName" : "CreatedTimeStamp",
									"BindingAttribute" : "CreatedTimeStamp"
								}, {
									"ColumnName" : "CheckedBy",
									"BindingAttribute" : "CheckedBy"
								}, {
									"ColumnName" : "FinishTimeStamp",
									"BindingAttribute" : "FinishTimeStamp"
								}, {
									"ColumnName" : "Start TimeStamp",
									"BindingAttribute" : "StartTimeStamp"
								}, {
									"ColumnName" : "ObsoleteData",
									"BindingAttribute" : "ObsoleteData"
								},
								{
									"ColumnName" : "ObsoletedTimeStamp",
									"BindingAttribute" : "ObsoletedTimeStamp"
								}, 
								
								]
							};

						var viewData = {};
						viewData.EntityName = "YCRBMR";
					
				
						 viewData.Condition = [/*{ ColumnName : "ProcessStep", Value : SHOPFLOOR_OPERATION_NAME ,ConType:"and"},*/
						                        { ColumnName : "YcrName", Value : "Time Loss" ,ConType:"and"},
					{ ColumnName : "UnitNumber", Value : batchNumberTF.getValue()}];
						
						 
					/*	 viewData.Match = {ProcessStep: SHOPFLOOR_OPERATION_NAME,
						                        YcrName: "Time Loss",
					 BatchNumber:{UnitNumber:batchNumberTF.getValue()}};*/
					
						viewData.Projection = {
								BatchNumber:{UnitNumber:true,OrderItemObj : {BomKey : true,PartKey:true}},
								ProcessStep:true,
								SetName:true,
								YcrName:true,
								CreatedBy:true,
								CreatedTimeStamp:true,
								CheckedBy:true,
								FinishTimeStamp:true,
								StartTimeStamp:true,
								ObsoleteData:true,
								ObsoletedTimeStamp:true,
								PDSObjectID:true,
								Shift:true
								
						};
						viewData.OrderBy = [ {
							ColumnName : "StartTimeStamp",
							Desc : true
						} ];
						viewData.schemaName = schemaPackName;
						viewData.cdsName = cdsName;
						$.ajax({
							type : "POST",
							url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryService.xsjs",

							contentType : "application/json",
							data : JSON.stringify(viewData),
							dataType : "json",

							beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
							complete : function(data) {sap.ui.core.BusyIndicator.hide();},
							success : function(data) {
								console.log("TimeLoss===>",data);
								
								
								
							
								var pdsObject={};var dataStore={};
								for(var i=0;i<data.length;i++){
									pdsObject.Id=data[i].PDSObjectID;
									
								}
							pdsArrayObject[pdsArrayObject.length]=pdsObject;
							console.log("PdsObject",pdsArrayObject);
							var commonObject=[];
						
							var newObject=[];
							var flag=true;
							var rowData=[];
							for(var index=0;index<data.length;index++){
							 commonObject=data[index];
							// for(var j=0;j<pdsArrayObject.length;j++){
								 var runtimeData=[];
									var viewData = {};
									viewData.EntityName = "YCRMapping";
									
									viewData.Action = "getTimeLoss";
									viewData.PDSObjectID = data[index].PDSObjectID;
									//viewData.LccName     = LCCValue;
									viewData.schemaName = schemaPackName;
									viewData.cdsName = cdsName;
									$.ajax({
										type : "POST",
										url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
										async:false,
										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
										complete : function(data) {sap.ui.core.BusyIndicator.hide();},
										success : function(childData) {
											
											console.log("Child Object=",childData);
											for(var k=0;k<childData.length;k++){
												commonObject[childData[k].Key]=childData[k].Value;
												console.log("Adding element in Child Object=",childData[k].Key,childData[k].Value);
												if(flag)
													{
													var obj={};
													obj.ColumnName=childData[k].Key;
													obj.BindingAttribute=childData[k].Key;
													
													timeLossCols.cols[timeLossCols.cols.length]=obj;
													}
												
											}
											flag=false;
											newObject[newObject.length]=commonObject;
											console.log("New Object=",commonObject);
										}
									});
											
							// }
							}
							 console.log("newObject=",newObject,timeLossCols);			
							var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
							 ycrTimeLossModel.setData("");
								ycrTimeLossModel.setData({
									timeLossRows : newObject,
									timeLossCols : timeLossCols
								});
								ycrTimeLossTable.setModel(ycrTimeLossModel);

								ycrTimeLossTable.bindAggregation("columns", "/timeLossCols/cols", function(
										sId, oContext) {
									var textTV = new sap.ui.commons.TextView();

									var bindString = oContext.getProperty("BindingAttribute");
									return new sap.ui.table.Column(sId, {
										label : "{ColumnName}",
										template : textTV.bindText(bindString),
										sortProperty : bindString,
										filterProperty : bindString

									});
								});
								ycrTimeLossTable.bindRows("/timeLossRows");
							
							 
					
								 
								 
							}
						});
						


						
						
						
						
}
				
				
					
				}
			});
	
	function refreshTimeLossTable(){
		pdsArrayObject=[];
		var timeLossCols = {
				"cols" : [ 
				           {
					"ColumnName" : "Shift",
					"BindingAttribute" : "Shift"
				}, {
					"ColumnName" : "Batch Number",
					"BindingAttribute" : "BatchNumber/UnitNumber"
				},
				{
					"ColumnName" : "Tube (Item Code)",
					"BindingAttribute" : "BatchNumber/OrderItemObj/PartKey/PartName"
				},
				{
					"ColumnName" : "Product Name",
					"BindingAttribute" : "BatchNumber/OrderItemObj/BomKey/BomName"
				},{
					"ColumnName" : "ProcessStep",
					"BindingAttribute" : "ProcessStep"
				}, {
					"ColumnName" : "Set Name",
					"BindingAttribute" : "SetName"
				}, {
					"ColumnName" : "Ycr Name",
					"BindingAttribute" : "YcrName"
				}, {
					"ColumnName" : "CreatedBy",
					"BindingAttribute" : "CreatedBy"
				},

				{
					"ColumnName" : "CreatedTimeStamp",
					"BindingAttribute" : "CreatedTimeStamp"
				}, {
					"ColumnName" : "CheckedBy",
					"BindingAttribute" : "CheckedBy"
				}, {
					"ColumnName" : "FinishTimeStamp",
					"BindingAttribute" : "FinishTimeStamp"
				}, {
					"ColumnName" : "Start TimeStamp",
					"BindingAttribute" : "StartTimeStamp"
				}, {
					"ColumnName" : "ObsoleteData",
					"BindingAttribute" : "ObsoleteData"
				},
				{
					"ColumnName" : "ObsoletedTimeStamp",
					"BindingAttribute" : "ObsoletedTimeStamp"
				}, 
				
				]
			};

		var viewData = {};
		viewData.EntityName = "YCRBMR";
		
		
		 viewData.Condition = [{ ColumnName : "YcrName", Value : "Time Loss" }];
	 /*if(ycrDropBox.getValue()!="NA"){
			 viewData.Condition = [{ ColumnName : "Shift", Value : ycrDropBox.getValue(),ConType:"or"}];
		}*/
		 
		viewData.Projection = {
				BatchNumber:{UnitNumber:true,OrderItemObj : {BomKey : true,PartKey:true}},
				ProcessStep:true,
				SetName:true,
				YcrName:true,
				CreatedBy:true,
				CreatedTimeStamp:true,
				CheckedBy:true,
				FinishTimeStamp:true,
				StartTimeStamp:true,
				ObsoleteData:true,
				ObsoletedTimeStamp:true,
				PDSObjectID:true,
				Shift:true
				
		};
		viewData.OrderBy = [ {
			ColumnName : "StartTimeStamp",
			Desc : true
		} ];
		viewData.schemaName = schemaPackName;
		viewData.cdsName = cdsName;
		$.ajax({
			type : "POST",
			url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",

			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
			complete : function(data) {sap.ui.core.BusyIndicator.hide();},
			success : function(data) {
				console.log("TimeLoss===>",data);
				
				
				
			
				var pdsObject={};var dataStore={};
				for(var i=0;i<data.length;i++){
					pdsObject.Id=data[i].PDSObjectID;
					
				}
			pdsArrayObject[pdsArrayObject.length]=pdsObject;
			console.log("PdsObject",pdsArrayObject);
			var commonObject=[];
		
			var newObject=[];
			var flag=true;
			var rowData=[];
			for(var index=0;index<data.length;index++){
			 commonObject=data[index];
			// for(var j=0;j<pdsArrayObject.length;j++){
				 var runtimeData=[];
					var viewData = {};
					viewData.EntityName = "YCRMapping";
					
					viewData.Action = "getTimeLoss";
					viewData.PDSObjectID = data[index].PDSObjectID;
					//viewData.LccName     = LCCValue;
					viewData.schemaName = schemaPackName;
					viewData.cdsName = cdsName;
					$.ajax({
						type : "POST",
						url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
						async:false,
						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
						complete : function(data) {sap.ui.core.BusyIndicator.hide();},
						success : function(childData) {
							
							console.log("Child Object=",childData);
							for(var k=0;k<childData.length;k++){
								commonObject[childData[k].Key]=childData[k].Value;
								console.log("Adding element in Child Object=",childData[k].Key,childData[k].Value);
								if(flag)
									{
									var obj={};
									obj.ColumnName=childData[k].Key;
									obj.BindingAttribute=childData[k].Key;
									
									timeLossCols.cols[timeLossCols.cols.length]=obj;
									}
								
							}
							flag=false;
							newObject[newObject.length]=commonObject;
							console.log("New Object=",commonObject);
						}
					});
							
			// }
			}
			 console.log("newObject=",newObject,timeLossCols);			
			var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
			 ycrTimeLossModel.setData("");
				ycrTimeLossModel.setData({
					timeLossRows : newObject,
					timeLossCols : timeLossCols
				});
				var printTimeLoss={};
				printAllObjectData=[];
				printTimeLoss.Rows=newObject;
				printTimeLoss.Column=timeLossCols;
				printAllObjectData[printAllObjectData.length]=printTimeLoss;
				ycrTimeLossTable.setModel(ycrTimeLossModel);

				ycrTimeLossTable.bindAggregation("columns", "/timeLossCols/cols", function(
						sId, oContext) {
					var textTV = new sap.ui.commons.TextView();

					var bindString = oContext.getProperty("BindingAttribute");
					return new sap.ui.table.Column(sId, {
						label : "{ColumnName}",
						template : textTV.bindText(bindString),
						sortProperty : bindString,
						filterProperty : bindString

					});
				});
				ycrTimeLossTable.bindRows("/timeLossRows");
			
			 
	
				 
				 
			}
		});
		//-------------------------------------//


		
		}

		
		refreshTimeLossTable();
	
	
	
		
	
		var refreshTimeLossHistoryButton = new sap.ui.commons.Button(
				{
					text : "Refresh",
					style : sap.ui.commons.ButtonStyle.Accept,
					press : function(){
						refreshTimeLossTable();
					}
				});
					
		/*
		var printTimeLossHistoryButton = new sap.ui.commons.Button(
				{
					text : "PDF",
					style : sap.ui.commons.ButtonStyle.Accept,
					press : function(){
						
						   winprint = window.open("about:blank");
						   printTempData+="<html><body><center><h3>Time Loss Report</h3></center>";
						   
					   printTempData +="<table>";
						   var printFlag=true;
						  	   for(var index=0;index<printAllObjectData.length;index++){
						  		 var pdfRows=printAllObjectData[index].Rows;  
						  		 if(printFlag){
								   var pdfColumns=printAllObjectData[index].Column;
								   console.log("Print Check",pdfColumns);
								   printTempData +="<tr>";
								   
								   for(var i=0;i<pdfColumns.length;i++){
									
									   console.log("Print Check Data",pdfColumns[i].ColumnName);
									   printTempData+="<th>"+pdfColumns[i].ColumnName+"</th>";    
									   }  
								   printTempData+="</tr>";
								   printFlag=false;
							   }
						  	   printTempData +="<tr>";
						  		 for(var i=0;i<pdfRows.length;i++){
										
									   console.log("Print Check Rows",pdfRows[i].Shift);
									   printTempData+="<td>"+pdfRows[i].Shift+"</td>";    
									   } 
						  	   printTempData +="</tr>";
							   
						   }
						  	 printTempData +="</table>";
						  	 
						  	 
						  	  //*********Start  Data Collection Set Print**************//*  
						        
				              var printTempData="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
				            				"<tr><h3>PDF</h3></tr>" ;
				              for (var index = 0; index<printAllObjectData.length; index++) {
				            	  var currentRow =printAllObjectData[index].Column;			
				            	//  printTempData+="<p>"+printAllObjectData[index].Name+"</p>";
				            	  printTempData+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" ;
										for(i=0;i<currentRow.length;i++){
											 printTempData+="<th style='border : 2px solid black;' width='8%'>"+currentRow[i].ColumnName+"</th>" ;
								            	}
												var row=printAllObjectData[index].Rows;
								            	printTempData+="<tr>";
								            		for(i=0;i<currentRow.length;i++){
								            			printTempData+="<td ><table style='border : 1px solid black;' width='100%'><th>";
								            				for (var checkIndex = 0; checkIndex < row.length; checkIndex++) {
												      		 	 printTempData+="<tr ><td style='border : 1px solid black;' width='100%'>"+(row[checkIndex][currentRow[i].Shift])+"</td></tr>";
										           				}
								            	printTempData+="</th></table></td>";
								            }
								   	 printTempData+="</tr>";
								   	 printTempData+="</tr>";
								     printTempData+="</table>";									            	 		
								}
				              printTempData+="</table>";	
				          
						  	 
						  	 
							   printTempData +="</body></html>";
						    winprint.document.write(printTempData);
						   
					}
				});
					
	*/

	
		layout.createRow(batchNumberLabel, batchNumberTF,searchTimeLossHistoryButton,"",refreshTimeLossHistoryButton);
		layout.createRow(shiftLabel, shiftDropBox,ycrLabel, ycrDropBox);		
		var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseMLC.setColSpan(7);
		serverResponseMLC.addContent("");
		
		layout.createRow(serverResponseMLC);

		var panel = new sap.ui.commons.Panel();
		panel.setTitle(new sap.ui.core.Title({
			text : "YCR BMR"
		}));
		panel.removeAllContent();
		panel.addContent(new sap.ui.layout.HorizontalLayout({content:[ycrTimeLossTable]}));
		
		var serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseDT.setColSpan(7);
		serverResponseDT.addContent(panel);
		layout.createRow(serverResponseDT);
		layout.createRow(serverResponseMLC);
		return layout;
	}
});