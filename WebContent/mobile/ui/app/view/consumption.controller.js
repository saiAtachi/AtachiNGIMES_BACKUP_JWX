sap.ui.controller("app.view.consumption", {

	/*consumeData: function() {

		var conModel = new sap.ui.model.json.JSONModel();
		var unitNumberTF = sap.ui.getCore().byId("unitSearch");
		var partNumberTF = sap.ui.getCore().byId("partInput");
		var quantityTF = sap.ui.getCore().byId("quantityInput");
		var partserial = sap.ui.getCore().byId("partserialInput");
		var consumptionPage = sap.ui.getCore().byId("consumption");
		consumptionPage.setTitle("Standard Transactions ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]");
		if (unitNumberTF != null && partNumberTF != null
				&& quantityTF != null && unitNumberTF != ""
					&& partNumberTF != "" && quantityTF != "") {

			var enteredquantity=quantityTF.getValue();
			partNumber = partNumberTF.getSelectedItem().getText();
			var viewData = {};
			viewData.EntityName = "ConsumptionPlan";
			viewData.Match      = {UnitKey : {UnitNumber : unitNumberTF.getValue()}};
			viewData.Condition  = [{ColumnName:"PartKey.PartName",Value:partNumber}];
			viewData.Projection = {UnitKey:{UnitKey:true},OrderItemKey:{OrderItemKey:true},BomItemKey:{BomItemName:true,Sequence:true,WorkflowKey:{WorkflowName:true},WorkflowStepKey:{SourceName:true}},PartKey:{PartName:true,PartRevision:true},PlannedQty:true,WorkFlow:true,PlanCreationTime:true};
			$.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
				contentType : "application/json",
				data : JSON.stringify(viewData),dataType : "json",
				success : function(Datavalue) 
				{         
					if(Datavalue!=undefined&&Datavalue!=null)
					{
						console.log("DataValue",Datavalue);
						var plannedQty = Datavalue[0].PlannedQty;
						var viewData = {};
						viewData.EntityName = "ConsumptionRecord";
						viewData.Condition = [{ColumnName:"UnitKey.UnitKey",Value:parseInt(Datavalue[0].UnitKey.UnitKey)},{ColumnName:"ConsumedPart.PartName",Value:partNumber}];
						viewData.Projection = {ConsumedQty:true};
						$.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
							contentType : "application/json",
							data : JSON.stringify(viewData),dataType : "json",
							success : function(consumedQty) 
							{  var count =null;
							if(consumedQty!=null&&consumedQty!="")
							{  
								for(var i=0;i<consumedQty.length;i++)
									count=count+parseFloat(consumedQty[i].ConsumedQty);
								console.log("connt",count);
								console.log("countt",parseFloat(enteredquantity)+parseFloat(count));
								if((parseFloat(enteredquantity)+parseFloat(count))<=plannedQty)
									createConsumptionRecord(Datavalue,enteredquantity);
								else
									sap.m.MessageToast.show("Please Enter Lower than PlannedQty");
							}
							else
							{
								console.log("countt",parseFloat(plannedQty)+","+enteredquantity);
								if(parseFloat(enteredquantity)<=parseFloat(plannedQty))
									createConsumptionRecord(Datavalue,enteredquantity);
								else
									sap.m.MessageToast.show("Please Enter Lower1 than PlannedQty");

							}



							},error : function(response) {
								console.log("Request Failed==>",response);
								if (response.responseText.indexOf('<html>') == -1)
									console.log(JSON.stringify(response.responseText));
								else
									console.log("Invalid Service Name");

							}
						});

					}else
						sap.m.MessageToast.show("No Consumption Has Been Created with this UnitNumber");
				},error : function(response) {
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						console.log(JSON.stringify(response.responseText));
					else
						console.log("Invalid Service Name");

				}


			});


		} else {
			sap.m.MessageToast.show("Please enter all the field!");
		}


	},*/
	onRowSelect: function(oEvent) {
		//var conModel = new sap.ui.model.json.JSONModel();headerConsumption
		var headConsumption = sap.ui.getCore().byId("headerConsumption");
		var oTable = sap.ui.getCore().byId("consumptionStatusTable");
		var oSelectedItem = oEvent.getParameter("listItem");
		
		var unitKey = oSelectedItem.getBindingContext().getProperty("UnitKey/UnitKey");//UnitKey/UnitKey
		var BomItemName = oSelectedItem.getBindingContext().getProperty("BomItemName");//BomItemKey/BomItemName
		var PartName = oSelectedItem.getBindingContext().getProperty("PartKey/PartName");//PartKey/PartName


		var conModel = new sap.ui.model.json.JSONModel();

		var viewData = {};
		viewData.EntityName = "ConsumptionRecord";
		viewData.Condition  = [{ColumnName:"UnitKey.UnitKey",Value:parseInt(unitKey)},{ColumnName:"ConsumedPart.PartName",Value:PartName}];
		viewData.Projection = {UnitKey:{UnitKey:true},BomItemKey:{BomItemName:true},WorkflowKey:{WorkflowName:true},WorkFlowStep:true,Sequence:true,PlannedQty:true,ConsumedQty:true,ConsumedPart:{PartName:true}};
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData),dataType : "json",
			success : function(unitDatavalue) 
			{            		
				headConsumption.setVisible(true);
				headConsumption.setText('Consumed Parts');
				conModel.setData({consumptionRows: unitDatavalue});
				oTable.unbindAggregation();
				oTable.setModel(conModel);
				oTable.bindAggregation("items", { path: "/consumptionRows", template : consumptionPartTemplate});
				sap.ui.getCore().byId("unitSearch").setValue("");
				sap.ui.getCore().byId("partInput").removeAllItems();//setValue("");
				sap.ui.getCore().byId("partInput").setValue("");
				sap.ui.getCore().byId("quantityInput").setValue("");

			},error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					console.log("Invalid Service Name");

			}

		});


	},
	getContextvalue: function() {
		var aUrl2 = 'app/services/consumption.xsjs?';
		var unitKey = sap.ui.getCore().byId("partTypeComboValue").getValue();
		var contextStatusTable = sap.ui.getCore().byId("consumptionStatusTable");

		console.log("s" + unitKey);
		var contextDetailsModel = new sap.ui.model.json.JSONModel();
		aUrl2 = addURLParams(aUrl2, 'cmd', 'getContextqty');
		aUrl2 = addURLParams(aUrl2, 'UnitKey', parseInt(unitKey));

		$.ajax({url: aUrl2, method: 'GET',
			success: function(myTxt) {
				if (myTxt == undefined) {
					alert('undefined value from server');
				} else {
					console.log("return value", myTxt);
					contextDetailsModel.setData({contextRows: myTxt});
					contextStatusTable.setModel(contextDetailsModel);
					contextStatusTable.bindRows("/contextRows/entries");
				}
			}, error: function(jqXHR, textStatus, errorThrown) {
				if (jqXHR.responseText == undefined) {
					alert('undefined value from server');
				} else {

					alert(jqXHR.responseText);
				}
			}});
	},
	onChangeUnitNumber: function() {
		quantityLabel.setText("Quantity");
		var oModel = new sap.ui.model.json.JSONModel();
		var headConsumption = sap.ui.getCore().byId("headerConsumption");
		var consumptionStatusDataTable = sap.ui.getCore().byId("consumptionStatusTable");
		unitNumberTF = sap.ui.getCore().byId("unitSearch");
		partNumberTF = sap.ui.getCore().byId("partInput");
		var partTypeCombo = sap.ui.getCore().byId("unitSearch").getValue();
		partNumberTF.removeAllItems();
		var viewData = {};
		viewData.EntityName = "ConsumptionPlan";
		viewData.Match      = {UnitKey : {UnitNumber : unitNumberTF.getValue()}};
		viewData.Projection = {UnitKey:{UnitKey:true},OrderItemKey:{OrderItemKey:true},BomItemKey:{BomItemName:true,Sequence:true,WorkflowKey:{WorkflowName:true},WorkflowStepKey:{SourceName:true}},PartKey:{PartName:true,PartRevision:true},PlannedQty:true,WorkFlow:true,PlanCreationTime:true};
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData),dataType : "json",
			success : function(Datavalue) 
			{   
				if(Datavalue.length>0){
				headConsumption.setVisible(true);
				headConsumption.setText('Consumption Plans');
				oModel.setData({contextRows: Datavalue});
				consumptionStatusDataTable.setModel(oModel);
				consumptionStatusDataTable.bindAggregation("items", { path: "/contextRows", template : consumptionTemplate});
				for(var i=0;i<Datavalue.length;i++)
					partNumberTF.addItem(new sap.ui.core.ListItem({text: Datavalue[i].PartKey.PartName+"__"+Datavalue[i].PartKey.PartRevision}));
				}
				else
					sap.m.MessageToast.show("Invalid Unit Number");
			},error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					console.log("Invalid Service Name");
			}
		});	

	}


});

consumptionTemplate = new sap.m.ColumnListItem({
	type : "Navigation",
	unread : false,
	vAlign : "Middle",
	cells : [
	         new sap.m.Text({
	        	 text : "{BomItemKey/BomItemName}",
	        	 wrapping : false
	         }),
	         new sap.m.Text({
	        	 text: "{PartKey/PartName}",
	        	 wrapping : false
	         }),
	         new sap.m.Text({
	        	 text: "{PlannedQty}",
	        	 wrapping : false
	         }), 
	         new sap.m.Text({
	        	 text: "{ConsumedQty}",
	        	 wrapping : false
	         })
	         ]
});

consumptionPartTemplate = new sap.m.ColumnListItem({
	type : "Navigation",
	unread : false,
	vAlign : "Middle",
	cells : [
	         new sap.m.Text({
	        	 text : "{BomItemKey/BomItemName}",
	        	 wrapping : false
	         }),
	         new sap.m.Text({
	        	 text: "{ConsumedPart/PartName}",
	        	 wrapping : false
	         }),
	         new sap.m.Text({
	        	 text: "{PlannedQty}",
	        	 wrapping : false
	         }), 
	         new sap.m.Text({
	        	 text: "{ConsumedQty}",
	        	 wrapping : false
	         })
	         ]
});

function createConsumptionRecord(unitDatavalue,quantityTF)
{

	var consumptionData = {};
	var createJSONData={};
	consumptionData.UnitKey             =  {SubEntity:"Unit", Key:{UnitKey:unitDatavalue[0].UnitKey.UnitKey}};
	consumptionData.ConsumedPart        =  {SubEntity:"Part", Key:{PartName:unitDatavalue[0].PartKey.PartName,PartRevision:parseInt(unitDatavalue[0].PartKey.PartRevision)}};
	consumptionData.BomItemKey          =  {SubEntity:"BomItem", Key:{BomItemName:unitDatavalue[0].BomItemKey.BomItemName}};
	consumptionData.ConsumedQty         =  parseFloat(quantityTF);
	consumptionData.PlannedQty          =  parseFloat(unitDatavalue[0].PlannedQty);
	consumptionData.Sequence            =  unitDatavalue[0].BomItemKey.Sequence.toString();
	consumptionData.ConsumptionStartTime=  new Date();
	consumptionData.ConsumptionEndTime  =  new Date();
	consumptionData.partSerial          =  partSerialTF.getValue(); 
	//consumptionData.WorkflowKey       =  unitDatavalue[0].BomItemKey.WorkflowKey.WorkflowName;
	//consumptionData.WorkFlowStep      =  unitDatavalue[0].BomItemKey.WorkflowStepKey.SourceName;
	consumptionData.ContextId           =  {SubEntity:"Context", Key:{ContextId:CONTEXT_OBJECT.ContextId}};   
	consumptionData.Actions             =  "Consumed";
	consumptionData.Comments            =  "Consumption";
	createJSONData.JSONEntityData       =  consumptionData;
	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/CreateConsumption.xsjs",
		contentType : "application/json",
		data : JSON.stringify(createJSONData),
		dataType : "json",
		success : function(data) 
		{
			console.log(data);
			sap.m.MessageToast.show("Data Consumed");

		},
		error : function(response) 
		{
			console.log("Request Failed==>",response);
			if (response.responseText.indexOf('<html>') == -1)
				console.log(JSON.stringify(response.responseText));
			else
				console.log("Invalid Service Name");
		},
	});

}