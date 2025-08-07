ValidationRegex = {
		ATA_201_ALPHA_NUMERIC:/^[a-z0-9._ ]*$/i,
		ATA_202_NUMERIC:/^[0-9 ]*$/,
		ATA_203_ALPHABETS:/^[a-z ]*$/i,
		ATA_204_EMAIL:/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
		ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
		ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION : /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
		//ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?([0-9]{2})\)?[-. ]?([0-9]{6})[-. ]?([0-9]{6})$/,
		ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?[0-9 ]*$/,
		
		 
};

addDCSButton = new sap.m.Button({text: "Add",press: addDCS,type: sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle");
removeDCSButton = new sap.m.Button({text: "Remove",press: removeDCSItem,type: sap.m.ButtonType.Accept}).addStyleClass("buttonStyle");
saveDCSButton = new sap.m.Button({text: "Save",press: saveDCSData,type: sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle");
cancelDCSButton = new sap.m.Button({text: "Cancel",press: cancelAll,type: sap.m.ButtonType.Reject}).addStyleClass("buttonStyle");
dcsModel = new sap.ui.model.json.JSONModel();
flag = true;
serialNumberValue = null;

dcHeader = new sap.m.Text().addStyleClass("label1");
dcsDialog = new sap.m.Dialog("dcsDialogBox", {
	title: "Insert DCS Items",
	content: [dcsBox = new sap.m.VBox("dcsBox",{
		 justifyContent: sap.m.FlexJustifyContent.Start,
		 alignItems: sap.m.FlexAlignItems.Center

	})

	], beginButton: new sap.m.Button({text: "Close", press: function() {
		dcsDialog.close();
	}})});
sap.ui.controller("app.view.dcs", {

	
});


//plannedDate.bindProperty("text","SP_DCSModel>/UnitKey/OrderItemObj/OrderKey/PlannedCompletionDate");
var spDCSModel = new sap.ui.model.json.JSONModel();

dcDataTable = new sap.m.Table("dcTable",{
    growing : true,
    growingThreshold: 3,
    width : screen.width+"px",
    inset : false,
    mode: "SingleSelectLeft",
    showUnread : true,
    growingScrollToLoad : false
    
    })
var vbox = new sap.m.VBox({
	items : [
                 scroll = new sap.m.ScrollContainer({
		 				  
                	width : screen.width+"px",
                     horizontal : true,
                     vertical : true,
		 				}),
 					scroll.addContent(dcDataTable),
	         ],
     justifyContent : sap.m.FlexJustifyContent.Start,
     alignItems : sap.m.FlexAlignItems.Center
});

function stringToBoolean(string) {
  switch (string.toLowerCase()) {
  case "true":
  case "yes":
  case "1":
    return true;
  case "false":
  case "no":
  case "0":
  case null:
    return false;
  default:
    return Boolean(string);
  }
}

function checkListComments(){

  var existComment    = sap.ui.getCore().byId("dcsExistingComments");
  var unitNumberTF = sap.ui.getCore().byId("dcsUnitSearch");
 // alert('Inside Checklist Comments : '+unitNumberTF.getValue());
  
  
  if(unitNumberTF.getValue()!=null&&unitNumberTF.getValue().trim()!="")
  {
    existComment.setValue("");
    dcsCommentsDialog.open();
    getDCSComments();
  }else{
    alert("Please Enter the Unit Number");
  }
  
  

}


//search DCS
function searchDCS() {
	loadEquipment();
	unitNumberTF = sap.ui.getCore().byId("dcsUnitSearch");
	//var orderNumberTV = sap.ui.getCore().byId("dcsOrderNumber");
	//var orderNumberItemTV = sap.ui.getCore().byId("dcsOrderItemNumber");
	dcsComboBox = sap.ui.getCore().byId("selectDCSName");
	
		var viewData = {};
		viewData.EntityName = "RuntimeUnitStatus";

		viewData.Condition = [ {
			ColumnName : "Status",
			Value : [ "UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD" ],
			ConType : "or"
		} ];
		viewData.Match = {
				CurrentOperationName : SHOPFLOOR_OPERATION_NAME,
				UnitKey : {
					UnitNumber : unitNumberTF.getValue()
				}
		};
		viewData.OrderBy = [ {
			ColumnName : "UnitKey.UnitKey",
			Desc : false
		} ];
		viewData.Projection = {
				CurrentOperationName : true,
				QtyCreated : true,
				QtyStarted : true,
				WorkFlowName : true,
				UnitStatusKey : true,
				Status : true,
				UnitKey : {
					UnitNumber : true,
					UnitKey : true,
					PartKey : true,
					OrderItemObj : {
						OrderItemNumber : true,
						BomKey : true,
						OrderKey : {
							OrderNumber : true,
							ERPOrderNumber : true,
							PlannedCompletionDate : true
						}
					}
				},
				Transactions : {
					EmployeeId : true
				}
			};
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",

			success : function(data) {
				if(data.length>0){
				var unit = unitNumberTF.getValue();
				
				if(unit != '' && unit != null){
					if (data != null && data.length > 0) {
						console.log("Data going to bind in TVs", data[0]);
						spDCSModel.setData(data[0]);
						sap.ui.getCore()
						.setModel(spDCSModel, "SP_DCSModel");
						SHOPFLOOR_DCS_UNIT_KEY = data[0].UnitKey.UnitKey;
						dcsComboBox.removeAllItems();

						var viewData = {};
						viewData.EntityName = "ConfigurationValues";
						viewData.Condition = [ {
							ColumnName : "ConfigurationName",
							Value : configNameGlobal
						}, {
							ColumnName : "EntityName",
							Value : SHOPFLOOR_OPERATION_NAME
						} ];
						viewData.Projection = {
								AttributeValues : true,
								ConfigurationAttribute : {
									AttributeType : true
								}
						};

						$
						.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

							contentType : "application/json",
							data : JSON.stringify(viewData),
							dataType : "json",

							success : function(datavalue) {

								var results = datavalue;

								if (results != null
										&& results.length > 0) {
									orderNumberTV
									.bindProperty("text",
									"SP_DCSModel>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
									orderNumberItemTV
									.bindProperty("text",
									"SP_DCSModel>/UnitKey/OrderItemObj/OrderItemNumber");
									console.log(
											"DataCollectionSet",
											datavalue);
									for (var index = 0; index < results.length; index++) {
										console
										.log(
												"DataCollectionSet",
												results[index].ConfigurationAttribute.AttributeType);
										switch (results[index].ConfigurationAttribute.AttributeType) {

										case 'DataCollectionSet':
											var configDCSString = results[index].AttributeValues;
											var configDCSStringArray = configDCSString
											.split(";");
											console
											.log(
													"configDCSStringArray..",
													configDCSStringArray);
											for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {
												if (configDCSStringArray[indexDCS] != "")
													dcsComboBox
													.addItem(new sap.ui.core.ListItem(
															{
																text : configDCSStringArray[indexDCS]
															}));
											}

											dcsComboBox
											.fireChange(configDCSStringArray[0]);
											break;

										default:
											console
											.log(results[index].AttributeType
													+ "="
													+ results[index].AttributeValues);

										}
									}
								
								}
							},
							error : function(response) {
								console.log("Request Failed==>",
										response);
								if (response.responseText
										.indexOf('<html>') == -1)
									console.log(JSON.stringify(response.responseText));
								else
									console.log("Invalid Service Name");
							}

						});

					}
				}
				else
				{
					orderNumberTV.setText("");
					orderNumberItemTV.setText("");
					dcsComboBox.removeAllItems();
					dcsComboBox.setValue("");
					//sap.m.MessageToast.show('Invalid Unit.');
					
				}
			}else
				sap.m.MessageToast.show("Invalid Unit Number");
			},
			error : function(response) {
				console.log("Request Failed==>", response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					console.log("Invalid Service Name");
			}
		});
		
	

		
}

function dcsAction()
{
	dcsName = dcsComboBox.getSelectedItem().getText();
	dcDataTable.unbindAggregation();
	initializeGrid();
	clearItems();
	
	}

//DCS Comments : getDCSComments
function getDCSComments(){
	var unitNumber = sap.ui.getCore().byId("dcsUnitSearch").getValue();  
    var unitKey ;
		var viewData = {};
		viewData.EntityName = "RuntimeUnitStatus";
		viewData.Match      = {UnitKey : {UnitNumber : unitNumber}};
	    viewData.Projection = {UnitKey: {UnitKey:true}};
		$
		.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {
    unitKey=data[0].UnitKey.UnitKey;
     console.log("unitkey",unitKey);
     dcsExistingCommentInput.setValue("");
     dcsExistingCommentInput.setEditable(false);
     var viewData1 = {};//,ContextId:{ContextId:true,EmployeeName:true}
	  	viewData1.EntityName = "Comments";
	  	viewData1.Condition = [{ColumnName : "UnitKey.UnitKey",Value :unitKey},{ColumnName : "CollectedAt",Value :'DataCollectionSet'}];
	  	viewData1.Projection ={Comment:true,CreationTime:true,ContextObj:{EmployeeName:true}};
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData1),
			dataType : "json",
			success : function(finalvalue) {
				console.log("sample",finalvalue.length);
             for(var i = 0; i<finalvalue.length; i++)
             {
         	  console.log("finalvalue",finalvalue);
              var enteredcomment    = dcsExistingCommentInput.getValue();
              var datevalue=finalvalue[i].CreationTime;
              //var splittedValue= datevalue.split("(")[1].split(")")[0];
              var splittedValue= datevalue.split("T")[0];
              var creationDate =new Date(splittedValue);
              console.log(creationDate);
              var append=finalvalue[i].ContextObj.EmployeeName+"["+creationDate.toDateString()+"]:"+finalvalue[i].Comment+"\n";
              dcsExistingCommentInput.setValue(append+"\n"+enteredcomment);
              }
         },error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					console.log("Invalid Service Name");
			},    
		});

},error : function(response) {
	console.log("Request Failed==>",response);
	if (response.responseText.indexOf('<html>') == -1)
		console.log(JSON.stringify(response.responseText));
	else
		console.log("Invalid Service Name");

}, });
		
  

}

//Comments Dialog
dcsCommentsDialog = new sap.m.Dialog("dcsCommentsDialog", {
  title: "Enter Your Comments",contentWidth: "65rem",
	contentHeight: "40rem",
  content: [vbox = new sap.m.FlexBox({
    items: [
        
        dcsExistingCommentInput = new sap.m.TextArea("dcsExistingComments", {wrap:'Soft',enable:false,width:"260px"}),
        dcsNewCommentInput = new sap.m.TextArea("dcsNewComments", {wrap:'Hard',placeholder: "Enter Comments...",width:"260px"}),
        dcsSaveCommentsButton = new sap.m.Button({text: 'Save',press:saveComments}).addStyleClass("buttonStyle"),
        
        

    ],
    direction:"Column",
    justifyContent: sap.m.FlexJustifyContent.SpaceAround,
    alignItems: sap.m.FlexAlignItems.Center,
    fitContainer: true

  })

  ], beginButton: new sap.m.Button({text: "Close", press: function() {
    dcsCommentsDialog.close();
  }})});

function saveComments(){
  var newcomments   = sap.ui.getCore().byId("dcsNewComments");
  var existComment    = sap.ui.getCore().byId("dcsExistingComments");
  var newcommentssave  = newcomments.getValue().trim();
  var contextId   = CONTEXT_OBJECT.ContextId;
  var unitNumber    = sap.ui.getCore().byId("dcsUnitSearch").getValue();  
  var unitKey =0;
  var viewData = {};
		viewData.EntityName = "RuntimeUnitStatus";
		viewData.Match      = {UnitKey : {UnitNumber : unitNumber}};
	    viewData.Projection = {UnitStatusKey: true,UnitKey:{UnitKey:true}};
		$
		.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",
			success : function(runtimeUnit) {
			if(newcommentssave != '' && newcommentssave != null){
			var commentsData = {};
			var createJSONData={};
			commentsData.UnitKey           = runtimeUnit[0].UnitKey.UnitKey;
			commentsData.Comment 		   = newcommentssave;
			commentsData.ContextObj        = contextId;
			commentsData.ContextSpecific   = "true";
			commentsData.CollectedAt       = "DataCollectionSet";/* unitNumberTF.getValue();*/
			createJSONData.JSONEntityData  = commentsData;
			$.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/shopfloor/CreateComments.xsjs",
				contentType : "application/json",
				data : JSON.stringify(createJSONData),
				dataType : "json",
				success : function(data) 
				{
					
					var enteredcomment  = existComment.getValue();
					var append=sessionUserId.toString()+"["+data+"]:"+newcommentssave+"\n";
					existComment.setValue(append+"\n"+enteredcomment);
					sap.m.MessageToast.show("Comments Sucessfully Saved");
					newcomments.setValue("");              
				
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
		else{
			sap.m.MessageToast.show('Invalid Input.');
		}
			
		},   error : function(response) 
		{
			console.log("Request Failed==>",response);
			if (response.responseText.indexOf('<html>') == -1)
				console.log(JSON.stringify(response.responseText));
			else
				console.log("Invalid Service Name");
		},       
		});
 
  
}


function initializeGrid() {
	
	if (SHOPFLOOR_DCS_UNIT_KEY != null) {

		var dcsComboBox = sap.ui.getCore().byId("selectDCSName");
		var dcsName = dcsComboBox.getSelectedItem().getText();
		var viewData = {};
		viewData.EntityName = "DataCollectionSetAttribute";
		viewData.Condition = [{ColumnName : "DcsName",Value :dcsName}];
		viewData.Projection = {AttributeName:true,AttributeType:true,Length:true,Precision:true,LowerLimit:true,
				UpperLimit:true,DefaultValue:true };
		$
		.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",

			success : function(data) {
				
				/*dcDataTable.unbindItems();
				dcDataTable.removeAllItems();
				dcDataTable.removeAllColumns();*/ 
				var dcsCols = data;
				if (data != null
						&& data.length > 0) {

					var firstColumn = [{
						"AttributeName": "SerialNumber",
						"ModifiedAttributeName": "SerialNumber"

					}];
					for (var index = 0; dcsCols.length > index; index++) {
						var currentRow = dcsCols[index];
						if (currentRow.AttributeName != null
								&& currentRow.LowerLimit != null
								&& currentRow.UpperLimit != null) {
							dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
							+ "["
							+ roundUsing(Math.floor, currentRow.LowerLimit, 3)
							+ " - "
							+ roundUsing(Math.floor, currentRow.UpperLimit, 3)
							+ ","
							+ "Def:"
							+ currentRow.DefaultValue
							+ "]";
							firstColumn
							.push(dcsCols[index]);
						} else if (currentRow.AttributeName != null) {
							dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
							+ "["
							    + "Def:"
							    + currentRow.DefaultValue
							    + "]";
							firstColumn
							.push(dcsCols[index]);
						}

						if (currentRow.AttributeType != null
								&& currentRow.AttributeType == "LocalDate")

						{
							dcsCols[index].ModifiedAttributeName = currentRow.AttributeName;
						}
					}
					
									
					dcsCols = firstColumn;
					runtimeDCS = dcsCols;
					console.log("dcsCols", dcsCols);


					var viewData = {};
					viewData.EntityName = dcsName;
					viewData.Cmd="GET";
					viewData.UnitKey=SHOPFLOOR_DCS_UNIT_KEY;

					$.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",

						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",
						
						success : function(data) {
							console.log("dcsVals"+
									JSON.stringify(data)+data.length);
							dcDataTable.removeAllColumns();
							
							for (var i = 0; i < data.length; i++) {

								for (key in data[i]) {
									var textValue = data[i][key];

									if (typeof textValue !== "object"
											&& typeof textValue === "string"
											&& textValue
											.indexOf("/Date(") > -1) {

										var startIndex = textValue
										.indexOf("(");
										var endIndex = textValue.indexOf(")");
										var tempValue = textValue.substring(startIndex + 1,endIndex);
										var tempDate = new Date(parseInt(tempValue));

										data[i][key] = tempDate.toDateString();
									}
								}
							}

							dcsModel.setData({dcsRows : data});
							sap.ui.getCore().setModel(dcsModel);
							
							var columnList = new sap.m.ColumnListItem();
							columnList.destroyCells(); 
							for (var i = 0; i < dcsCols.length && i<5; i++) {
								
								dcDataTable.addColumn(new sap.m.Column({
									header : new sap.m.Label({
										text : dcsCols[i].ModifiedAttributeName
									})
								}));
								columnList.addCell(new sap.m.Text({
									text : {
										path : dcsCols[i].AttributeName
									}
								}));
							}
							

							
							dcDataTable.bindItems({
				                path: "/dcsRows/",
				                template: columnList,
				                
				            });
						
							
							//
							//dcDataTable.bindAggregation("items", { path: "/dcsRows", template : dcsTemplate});//bindRows("/dcsRows");
							
						},error : function(response) {
							console.log("Request Failed==>",response);
							if (response.responseText.indexOf('<html>') == -1)
								console.log(JSON.stringify(response.responseText));
							else
								console.log("Invalid Service Name");
						},

					});
				}
			
			},error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					console.log("Invalid Service Name");
			}

		});

	}
	else {
		console.log("Data not found!!!");
	}
}


function clearItems(){
	var showTab = sap.ui.getCore().byId("showdcTable");
	showTab.removeAllItems();
	dcHeader.setText(dcsName);
	showTab.addItem(dcHeader);
	showTab.addItem(dcDataTable);
	showTab.addItem(addDCSButton);
	showTab.addItem(removeDCSButton);
	showTab.addItem(cancelDCSButton);
}
function roundUsing(func, number, prec) {
    var tempnumber = number * Math.pow(10, prec);
    tempnumber = func(tempnumber);
    return tempnumber / Math.pow(10, prec);
}
function addDCS() {

	var showDCSBox = sap.ui.getCore().byId("dcsBox");
	showDCSBox.removeAllItems();
            console.log("runtimeDCS11",runtimeDCS);
            if (runtimeDCS != null) {
              for (var index = 0; index < runtimeDCS.length; index++) {

                if (runtimeDCS[index].AttributeName != null
                        && runtimeDCS[index].AttributeName != ""
                        && runtimeDCS[index].AttributeName != "SerialNumber") {
                  var label = new sap.m.Label()
                          .setText(runtimeDCS[index].ModifiedAttributeName).addStyleClass('label3');
                  var textTF = sap.ui.getCore().byId(
                          runtimeDCS[index].AttributeName);

                  if (textTF == "undefined"
                          || textTF == null)
                    {
                    if (runtimeDCS[index].AttributeType == "LocalDate") {
                        textTF = new sap.m.DateTimeInput(
                                runtimeDCS[index].AttributeName,
                                {
                                	type : sap.m.DateTimeInputType.DateTime});

                      } else {
                      textTF = new sap.m.Input(
                              runtimeDCS[index].AttributeName);

                    }
                    }
                  
                  else
                    {
                    textTF.destroy();
                    if (runtimeDCS[index].AttributeType == "LocalDate") {
                      textTF = new sap.m.DateTimeInput({ type : sap.m.DateTimeInputType.DateTime});
                    	  /*new sap.ui.commons.DatePicker(
                              runtimeDCS[index].AttributeName,
                              {
                                width: "10em",
                                value: {
                                  path: "/dateValue",
                                  type: new sap.ui.model.type.Date(
                                          {pattern: "yyyy-MM-dd"})}});*/

                    } else {
                      textTF = new sap.m.Input(
                              runtimeDCS[index].AttributeName);

                    }
                    }
                  textTF.setValue(runtimeDCS[index].DefaultValue);
                  showDCSBox.addItem(label);
                  showDCSBox.addItem(textTF);
                  //dcsItemLayout.createRow(label, textTF);
                  console.log("New row created with ",
                          runtimeDCS[index].AttributeName);

                }

              }
              
              showDCSBox.addItem(saveDCSButton);

            }
            dcsDialog.open();
          }

function cancelAll(){
	var showTab = sap.ui.getCore().byId("showdcTable");
	showTab.removeAllItems();
	showTab.addItem(dcsUnitLabel);
	showTab.addItem(dcsUnitNumber);
	showTab.addItem(dcsOrderLabel);
	showTab.addItem(orderNumberTV);
	showTab.addItem(dcsOrderItemLabel);
	showTab.addItem(orderNumberItemTV);
	showTab.addItem(selectDCSLabel);
	showTab.addItem(selectDCSInput);
	showTab.addItem(equipmentLabel);
	showTab.addItem(equipmentComboBox);
	showTab.addItem(dcsGoButton);
	showTab.addItem(dcsCommentButton);	   
}

function saveDCSData() {
            console.log("Saving data inprograss...");
            var saveFlag = true;
            console.log("runtimeDCS",
                    runtimeDCS);
            try {
              if (runtimeDCS != null) {
                var dcsData = {};
                for (var index = 0; index < runtimeDCS.length; index++) {
                  
                  console.log("index DCS="+index);
                  var cureentDCSObj=runtimeDCS[index];
                  var attributeNameId = cureentDCSObj.AttributeName.replace(/\s+/g, '');
                  var attributeName = cureentDCSObj.AttributeName;
                  var attributeType = cureentDCSObj.AttributeType;
                  if (attributeName != null
                          && attributeName != ""
                          && attributeName != "SerialNumber") {

                    var textTF = sap.ui.getCore().byId(attributeNameId);
                    
                    console.log("textTF--="+textTF);
                    var ItemValue = textTF.getValue();
                   
                    if (ItemValue != null
                            && ItemValue != "") {
                      switch (attributeType) {
                      case "String":
                        if (ItemValue.length <= cureentDCSObj.Length) {
                          dcsData[attributeName] = ItemValue;
                        } else {
                          textTF.setValueState(sap.ui.core.ValueState.Error);
                          console.log(cureentDCSObj.Length
                                          + " characters only allowed for "
                                          + attributeName);
                          saveFlag = false;
                        }
                        break;
                      case "Integer":
                        var currentValue = parseInt(ItemValue);
                        var lowVal=cureentDCSObj.LowerLimit;
                        var upVal=cureentDCSObj.UpperLimit;
                       
                        dcsData[attributeName] = parseInt(ItemValue);

                        if (currentValue >= lowVal
								&& currentValue <= upVal) {
							textTF
									.setValueState(sap.ui.core.ValueState.OK);

						} else {
							if(ItemValue != '' && ItemValue.charAt("0") != " " && (!ItemValue.match(ValidationRegex.ATA_205_FLOAT ))){
							/*checkAndCreateNCRLog(
									dcsName,
									attributeName,
									currentValue,
									lowVal,
									upVal);*/

						}}
                        break;
                      case "Boolean":
                        dcsData[attributeName] = ItemValue;
                        break;

                      case "DecimalFloat":

                        var currentValue = parseFloat(ItemValue);
                        var lowVal=cureentDCSObj.LowerLimit;
                        var upVal=cureentDCSObj.UpperLimit;
                       
                        dcsData[attributeName] = parseInt(ItemValue);

                        if (currentValue >= cureentDCSObj.LowerLimit
                                && currentValue <= cureentDCSObj.UpperLimit) {
                          textTF.setValueState(sap.ui.core.ValueState.OK);
                         

                        } else {
								 if (ItemValue != '') {
									checkAndCreateNCRLog(dcsName,
											attributeName, currentValue,
											lowVal, upVal);
								}
                        }
                        break;
                      case "LocalDate":

                        dcsData[attributeName] = new Date(ItemValue);
                        	
                        break;

                      default:
                        console.log("Problem in the dataType= "
                                        + attributeType
                                        + " and its name = "
                                        + attributeName);

                      }
                    }
                  }

                }
                if (saveFlag) {
                	console.log("ItemValue",ItemValue);
                	if(ItemValue != '' && ItemValue.charAt("0") != ""){
              	  dcsData.UnitKey = parseInt(SHOPFLOOR_DCS_UNIT_KEY);
              	      	  console.log("Sample data",dcsData);

                
                                    
                                    var viewData = {};
                              	  viewData.EntityName = dcsName;
                              	  viewData.Cmd="ADD";
                              	viewData.UnitKey=SHOPFLOOR_DCS_UNIT_KEY;
                              	viewData.OperationName = SHOPFLOOR_OPERATION_NAME;
                              	if(flag){
									viewData.EquipmentName = equipmentComboBox.getSelectedItem().getText();
								}else{
									viewData.EquipmentName = "";
								}
                              	 viewData.JSONData=dcsData;
                              		$
                      				.ajax({
                      					type : "POST",
                      					url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",

                      					contentType : "application/json",
                      					data : JSON.stringify(viewData),
                      					dataType : "json",

                      					success : function(data) {
                      						console.log("result..",data);
                      						console.log(data);
                      						initializeGrid();
                      						
                      						//cancelAll();
                      						dcsDialog.close();
                      						sap.m.MessageToast.show('New Record Saved Successfully.');
                      					}});
                                 
                	}else{
                		sap.m.MessageToast.show("Please Correct input Fields");
					}

					}
				}
			} catch (exception) {
              console.log("Error:"
                              + exception.message);
            }

          }

	

var viewData = {};
viewData.EntityName = "ConfigurationValues";
viewData.Condition = [{ColumnName : "ConfigurationAttribute.AttributeName",Value :"Associate_Equipment"},{ColumnName : "EntityName",Value :SHOPFLOOR_OPERATION_NAME}];
viewData.Projection = {AttributeValues:true};


$
 .ajax({
	type : "POST",
	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

	contentType : "application/json",
	data : JSON.stringify(viewData),
	dataType : "json",

	success : function(data) {
		var result = data[0].AttributeValues;
		console.log("data",data);
		console.log("result",result);
		if(result == "true"){
		console.log("hiiii");
			
		equipmentLabel.setVisible(true);
		equipmentComboBox.setVisible(true);
		}else 
			{
			equipmentLabel.setVisible(false);
			equipmentComboBox.setVisible(false);
			flag = false;
			console.log("equipValue--",equipmentComboBox.getValue()); 
			}
		 
     
},
	error : function(response) {
		console.log(
				"Request Failed==>",
				response);
		if (response.responseText
				.indexOf('<html>') == -1)
			serverResponse
					.setText(JSON
							.stringify(response.responseText));
		else
			serverResponse
					.setText("Invalid Service Name");
	},

});


function loadEquipment(){
	 var viewData = {};
		viewData.EntityName = "Equipment";
		viewData.Condition = {};
		
		viewData.Projection = {EquipmentName:true};
		
		equipmentNameModel = new sap.ui.model.json.JSONModel();
   $
		 .ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",

			success : function(data) {
				
				var result = data;
				console.log("EquipmentName...",result);
				
				  equipmentComboBox.removeAllItems();
				  for(var indexEQP = 0; indexEQP < result.length; indexEQP++)
					equipmentComboBox.addItem(new sap.ui.core.ListItem(
							{
								text : result[indexEQP].EquipmentName
							}));
				
		},
			error : function(response) {
				console.log(
						"Request Failed==>",
						response);
				if (response.responseText
						.indexOf('<html>') == -1)
					serverResponse
							.setText(JSON
									.stringify(response.responseText));
				else
					serverResponse
							.setText("Invalid Service Name");
			},

		});
		
	  }
	 

function getControls() {
    var vbox = new sap.m.FlexBox("showdcTable",{
            items: [
                    dcsUnitLabel = new sap.m.Text({text:"Unit Number:"}).addStyleClass("label1"),
                    dcsUnitNumber = new sap.m.SearchField("dcsUnitSearch",{width:'250px',placeholder:"Enter Unit Number",
                      liveChange:searchDCS
                    }),
                    dcsOrderLabel = new sap.m.Text({text:"Order Number :"}).addStyleClass("label1"),
                     orderNumberTV = new sap.m.Text().addStyleClass("label2"),
                    //dcsOrderNumber = new sap.m.Text("dcsOrderNumber").addStyleClass("label2"),
                    dcsOrderItemLabel = new sap.m.Text({text:"Order Item Number :"}).addStyleClass("label1"),
                    orderNumberItemTV = new sap.m.Text().addStyleClass("label2"),
                    //dcsOrderItemNumber = new sap.m.Text("dcsOrderItemNumber").addStyleClass("label2"),
                    selectDCSLabel = new sap.m.Text({text:"Select DCS Name :"}).addStyleClass("label1"),
                    selectDCSInput = new sap.m.Select("selectDCSName",{width:'250px',placeholder:"Select DCS"}),
                    equipmentLabel = new sap.m.Text({text:"Select Equipment Name :"}).addStyleClass("label1"),
                    equipmentComboBox = new sap.m.Select("selectEquipmentName",{width:'250px',placeholder:"Select DCS"}),
                    dcsGoButton = new sap.m.Button({text: 'GO', 
                        type: sap.m.ButtonType.Accept
                        ,press: dcsAction
                      }).addStyleClass("buttonStyle"),
                    dcsCommentButton = new sap.m.Button({text: 'Comments', 
                      type: sap.m.ButtonType.Emphasized
                      ,press: checkListComments
                    }).addStyleClass("buttonStyle")
                   
                   
            ],
            direction:"Column",
            justifyContent: sap.m.FlexJustifyContent.Start,
            alignItems: sap.m.FlexAlignItems.Center
    });
   // equipmentLabel.setVisible(false);
   // equipmentComboBox.setVisible(false);
    return vbox;
		

	}


	 dcDataTable.attachSelectionChange(function(oEvent) {

		 var oSelectedItem = oEvent.getParameter("listItem");
		 serialNumberValue = oSelectedItem.getBindingContext().getProperty("SerialNumber");

	 });
	
	 
	 
	
	  
function removeDCSItem() {
	var serialno = serialNumberValue;
if(serialno != null){
	
	var viewData = {};
	viewData.EntityName = dcsName;
	viewData.SerialNumber = serialno;
	viewData.Cmd = "REMOVE";

	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {
			sap.m.MessageToast.show("Result : "+ data);
			initializeGrid();
			//cancelAll();
			//sap.m.MessageToast.show('Record Deleted Successfully.');
			serialno = null;
			
		},
		error : function(response) {
			console.log("Request Failed==>", response);
			if (response.responseText.indexOf('<html>') == -1)
				console.log(JSON.stringify(response.responseText));
			else
				console.log("Invalid Service Name");
		},

	});

}
else{
	sap.m.MessageToast.show('No records selected.');
}
}