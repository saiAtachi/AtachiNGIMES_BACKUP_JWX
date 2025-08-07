var unitModel = new sap.ui.model.json.JSONModel();
var selectedRowIndex = -1;
var reasonCode = null;
var reasonCodeComplete = null;
var defectCode = null;
var controlsList = [];
var eSignStartFlag = false;
var eSignScrapFlag = false;
var eSignCompleteFlag = false;
var eSignReleaseFlag = false;
var eSignShipFlag = false;
var eSignHoldFlag = false;
var unitDialog = null;
var qrDialog= null;
var completeDialog = null;
var scrapDialog = null;
var holdDialog = null;
var releaseDialog = null;
var uniBox=null;
var unitStatus = null;
var transactionAction = null;
unitBox = new sap.m.VBox({
	items : [ eSignUserText = new sap.m.Text({
		text : "User Name"
	}), eSignUserInput = new sap.m.Input("esignUser", {
		placeholder : "Enter User Name...",
		width : "250px"
	}), eSignUserPasswordText = new sap.m.Text({
		text : "Password"
	}), eSignUserPasswordInput = new sap.m.Input("esignPassword", {
		placeholder : "Enter Password...",
		type : "Password",
		width : "250px"
	})
	/*, eSignButton = new sap.m.Button({
		text : 'Sign In',
		width : '100px'
	}).addStyleClass("buttonStyle")*/

	],
	justifyContent : sap.m.FlexJustifyContent.Start,
	alignItems : sap.m.FlexAlignItems.Center,
	//width : "500px"
});

unitDialog = new sap.m.Dialog({
	beginButton : new sap.m.Button({
		text : "Close",
		press : function() {
			unitBox.removeItem(eSignButton);
			unitDialog.close();
		}
	})
});

function addESignatureContents(){
	unitDialog.setTitle("Electronic Signature Required");
	unitDialog.removeAllContent();
	unitDialog.addContent(unitBox);
	unitDialog.open();
}


//Complete Unit Dialog
completeBox = new sap.m.VBox({
	items : [ reasonText = new sap.m.Label({
		text : "Select Reason Code :"
	}).addStyleClass("label3"),
	reasonCodeComplete = new sap.m.Select("reasonCodeComplete", {
		placeholder : "ReasonCode"
	}), defectText = new sap.m.Label({
		text : "Select Defect Code :",
		visible : false
	}).addStyleClass("label3"),
	defectCode = new sap.m.Select("defectCode", {
		placeholder : "DefectCode",
		visible : false
	}), completeButton = new sap.m.Button({
		text : 'Complete',
		width : '100px',
		press : completeUnitAction
	}).addStyleClass("buttonStyle")

	],
	justifyContent : sap.m.FlexJustifyContent.Start,
	alignItems : sap.m.FlexAlignItems.Center

});

//Scrap Unit Dialog
scrapBox = new sap.m.VBox({
	items : [ scrapReasonText = new sap.m.Label({
		text : "Select Reason Code :"
	}).addStyleClass("label3"),
	scrapReasonCode = new sap.m.Select("scrapReasonCode", {
		placeholder : "ReasonCode"
	}), scrapButton = new sap.m.Button({
		text : 'Scrap Unit',
		width : '100px',
		press : scrapUnit
	}).addStyleClass("buttonStyle")

	],
	justifyContent : sap.m.FlexJustifyContent.Start,
	alignItems : sap.m.FlexAlignItems.Center

});

//Hold Unit Dialog
holdBox = new sap.m.VBox({
	items : [ holdReasonText = new sap.m.Label({
		text : "Select Reason Code :"
	}).addStyleClass("label3"),
	holdReasonCode = new sap.m.Select("holdReasonCode", {
		placeholder : "ReasonCode"
	}), holdButton = new sap.m.Button({
		text : 'Hold Unit',
		width : '100px',
		press : holdUnit
	}).addStyleClass("buttonStyle")

	],
	justifyContent : sap.m.FlexJustifyContent.Start,
	alignItems : sap.m.FlexAlignItems.Center

});

//Release Unit Dialog
releaseBox = new sap.m.VBox({
	items : [ releaseReasonText = new sap.m.Label({
		text : "Select Reason Code :"
	}).addStyleClass("label3"),
	releaseReasonCode = new sap.m.Select("releaseReasonCode", {
		placeholder : "ReasonCode"
	}), releaseButton = new sap.m.Button({
		text : 'Release Unit',
		width : '100px',
		press : releaseUnit
	}).addStyleClass("buttonStyle")

	],
	justifyContent : sap.m.FlexJustifyContent.Start,
	alignItems : sap.m.FlexAlignItems.Center

});

var reasonCodeTemplate = new sap.ui.core.ListItem({
	text : "{reasonCodeNameList>ReasonCodesName}"
});
var defectReasonCodeTemplate = new sap.ui.core.ListItem({
	text : "{defectReasonCodeNameList>ReasonCodesName}"
});
reasonCodeComplete.attachChange(function() {

	var defectCodeDBModel = new sap.ui.model.json.JSONModel();
	if (reasonCodeComplete.getSelectedItem().getText() == "FAIL") {
		var reasonCodeData = {};
		reasonCodeData.EntityName = "ReasonCodes";
		reasonCodeData.Condition = [ {
			ColumnName : "Category",
			Value : "DEFECT"
		}, {
			ColumnName : "Operations.OperationName",
			Value : SHOPFLOOR_OPERATION_NAME
		} ];

		reasonCodeData.OrderBy = [ {
			ColumnName : "ReasonCodesName",
			Desc : false
		} ];

		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(reasonCodeData),
			dataType : "json",

			success : function(data) {

				var defectCodeDBModel = new sap.ui.model.json.JSONModel();
				if (data != null && data.length > 0) {
					defectCodeDBModel.setData({
						reasonCodeNameList : data
					});
					console.log('cols-'
							+ defectCodeDBModel
							.getJSON());
					sap.ui.getCore().setModel(
							defectCodeDBModel,
					"defectReasonCodeNameList");

					defectCode.bindItems(
							"defectReasonCodeNameList>/reasonCodeNameList",
							defectReasonCodeTemplate);
					console.log('values binded');
				} else {
					defectCode.addItem(new sap.ui.core.ListItem({
						text : "NA"
					}));

				}
				defectText.setVisible(true);
				defectCode.setVisible(true);

				 }
		});
	} 

	else {

		defectCode.addItem(new sap.ui.core.ListItem({text:"NA"}));
		defectText.setVisible(false);
		defectCode.setVisible(false);

  }

});
//Main Controller Methods
sap.ui
.controller(
		"app.view.standardTransactions",
		{

			intializeActions : function() {

				// refreshTable();

				var unitTable = sap.ui.getCore().byId("oTable");
				var unitText = sap.ui.getCore().byId("unitTextInput");
				transactionAction = sap.ui.getCore().byId(
				"actionTextInput");

				// Checking Esignature
				var viewData = {};
				viewData.EntityName = "ConfigurationValues";
				viewData.Condition = [ {
					ColumnName : "ConfigurationName",
					Value : configNameGlobal,
					ConType : "and"
				}, {
					ColumnName : "EntityName",
					Value : SHOPFLOOR_OPERATION_NAME,
					ConType : "and"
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

					success : function(data) {
						console.log("hillslfkalsdfj;alsdfj;asdfklasdflasdf");
						var results = data;
						if (results != null
								&& results.length > 0) {
							var button = ["Images","Workflow"];
							for (var index = 0; index < results.length; index++) {
								switch (results[index].ConfigurationAttribute.AttributeType) {
								case 'Button':

									var configButtonsString = results[index].AttributeValues;
									var buttonsArray = configButtonsString
									.split(";");
									
									for(var index1=0;index1< button.length;index1++)
                                    { 
									for (var indexInner = 0; indexInner < buttonsArray.length; indexInner++) {
										
										 if(buttonsArray[indexInner]== button[index1]){
											 buttonsArray.splice(indexInner, 1);
   											
   										 }
										 console.log("Inside Buttons100",buttonsArray);
									}
                                    }
									
								for (var indexInner = 0; indexInner < buttonsArray.length-1; indexInner++) {
									transactionAction.addItem(new sap.ui.core.ListItem(
											{
												text : buttonsArray[indexInner]
											}));
									}

									break;
								case 'ESignature':
									console.log("Inside ESignature",
											results[index].AttributeValues);

									if (ACTIVE_CONFIGURATION_OBJ != null
											&& ACTIVE_CONFIGURATION_OBJ.ESignature) {
										var tempString = results[index].AttributeValues;
										var eSignatureItems = tempString.split(";");
										for (var indexInner = 0; indexInner < eSignatureItems.length; indexInner++) {
											switch (eSignatureItems[indexInner]) {

											case "Start":
												eSignStartFlag = true;
												break;
											case "Complete":
												eSignCompleteFlag = true;
												break;
											case "Quarantine":
												eSignQuarantineFlag = true;
												break;
											case "Scrap":
												eSignScrapFlag = true;
												break;
											case "Ship":
												eSignShipFlag = true;
												break;
											case "Hold":
												eSignHoldFlag = true;
												break;
											case "Release":
												eSignReleaseFlag = true;
												break;
											default:
												console
												.log(
														"Inside Buttons2",
														eSignatureItems[indexInner]);
											}
											console
											.log(
													"Inside Buttons1",
													eSignatureItems);
										}
									}
									break;

								default:
									console
									.log(results[index].ConfigurationAttribute.AttributeType
											+ "="
											+ results[index].AttributeValues);

								}
							}
						}
						console.log("Before layout",
								controlsList);
						
					
					},
					error : function(response) {
						console.log("Request Failed==>",
								response);
						sap.m.MessageToast.show("Invalid Unit Number");


					},
					

				});

				// change rows on unit selection
				/*unitText.attachLiveChange(function(oEvent) {
					unitTable.unbindAggregation();
					var filterValue = unitText.getValue();
					if (filterValue != "") {

						var oTemplate = new sap.m.ColumnListItem(
								{
									// type : "Navigation",
									unread : false,
									vAlign : "Middle",
									cells : [
									         new sap.m.Text(
									        		 {
									        			 text : "{UnitKey/UnitNumber}",
									        			 wrapping : false
									        		 })
									         .addStyleClass("tableText"),
									         new sap.m.Text(
									        		 {
									        			 text : "{UnitKey/OrderItemObj/OrderKey/OrderNumber}",
									        			 wrapping : false
									        		 })
									         .addStyleClass("tableText"),
									         new sap.m.Text(
									        		 {
									        			 text : "{Status}",
									        			 wrapping : false
									        		 })
									         .addStyleClass("tableText"),
									         new sap.m.Text(
									        		 {
									        			 text : "{QtyCreated}",
									        			 wrapping : true
									        		 })
									         .addStyleClass("tableText"),
									         new sap.m.Text(
									        		 {
									        			 text : "{QtyStarted}",
									        			 wrapping : true
									        		 })
									         .addStyleClass("tableText"),,
									         new sap.m.Text(
									        		 {
									        			 text : "{Age}",
									        			 wrapping : true
									        		 })
									         .addStyleClass("tableText") ]
								});

						viewData = {};
						viewData.EntityName = "RuntimeUnitStatus";
                        console.log("1111");
						viewData.Condition = [ {
							ColumnName : "Status",
							Value : [ "UNIT_QUEUED",
							          "UNIT_STARTED",
							          "UNIT_ON_HOLD" ],
							          ConType : "or"
						} ];
						viewData.Match = {
								CurrentOperationName : SHOPFLOOR_OPERATION_NAME,
								UnitKey : {
									UnitNumber : filterValue
								}
						};
						viewData.OrderBy = [ {ColumnName :
							"CreationTime",Desc:false}];
						// viewData.Projection
						// =UNIT_STATUS_PROJECTION;
						viewData.Projection = {
								CreationTime : true,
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
								}
						};

						$
						.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryServiceByAge.xsjs",

							contentType : "application/json",
							data : JSON
							.stringify(viewData),
							dataType : "json",

							success : function(data) {
								console.log("Camp");
								unitModel.setData({
									unitRows : data
								});
								//unitStatus = "10000941";
								unitTable
								.setModel(unitModel);
								unitTable
								.bindAggregation(
										"items",
										{
											path : "/unitRows",
											template : oTemplate
										});
								var results = data;
								var unitStatus = results[0].UnitStatusKey;
								var viewData = {};
								viewData.EntityName= "RuntimeUnitStatus";
								viewData.Condition = [ {ColumnName : "UnitStatusKey",Value : unitStatus } ];

								viewData.Projection = {	Status : true };
								
								$
								.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryService.xsjs",

									contentType : "application/json",
									data : JSON
									.stringify(viewData),
									dataType : "json",

									success : function(data) {
										var result = data;
										console.log("Not Started");
										if(result[0].Status == "UNIT_STARTED"){
											transactionAction.removeAllItems();
											var button = ["Complete","Hold","Scrap"];
											for(var index = 0 ; index < button.length;index++){
												transactionAction.addItem(new sap.ui.core.ListItem({text : button[index]}));
											}
										}else if(result[0].Status == "UNIT_ON_HOLD")
										{
											transactionAction.removeAllItems();
											var button = ["Release"];
											for(var index = 0 ; index < button.length;index++){
												transactionAction.addItem(new sap.ui.core.ListItem({text : button[index]}));
											}
										}
										else if(result[0].Status == "UNIT_QUEUED")
										{
											transactionAction.removeAllItems();
											var button = ["Start","Complete","Hold","Scrap","Release"];
											for(var index = 0 ; index < button.length;index++){
												transactionAction.addItem(new sap.ui.core.ListItem({text : button[index]}));
											}
										}
										
										console.log("Status======",data);
									
									}
								});
							}
						});

					} else {
						unitTable.unbindAggregation();
						refreshTable();
					}
				});*/

			},qrCheck: function(){
				var unitText = sap.ui.getCore().byId("unitTextInput");
				 $('#ScannDiv').html('');
				 qrDialog = new sap.m.Dialog({
				    	beginButton : new sap.m.Button({
				    		text : "Close",
				    		press : function() {
				    			var text = document.getElementById("scanned-QR").innerHTML;
				    			unitText.setValue(text);
				    			
				    			jQuery(function(){
				    		  		   jQuery('#pause').click();
				    		  		});
				    			//$('#ScannDiv').html('');
				    			console.log("result",text);
				    			 qrDialog.close();
				    			 
				    		}
				    	})
			
			    });
		
		     
			    
		         
			     pageHTML = new sap.ui.core.HTML({
					content:   '<head>'+
					'<script type="text/javascript" src="http://maxcdn.bootstrapcdn.com/bootstrap/3.3.4/js/bootstrap.min.js">'+'</script>'+					'<script type="text/javascript" src="qr/QS/qrcodelib.js">'+'</script>'+
					'<script type="text/javascript" src="qr/QS/WebCodeCam.js">'+'</script>'+
					'<script type="text/javascript" src="qr/QS/qrcodelib.js">'+'</script>'+
					'<script type="text/javascript" src="qr/QS/DecoderWorker.js">'+'</script>'+
					'<script type="text/javascript" src="qr/QS/main.js">'+'</script>'
					
			    + '<LINK href="qr/QS/lasar.css" rel="stylesheet" type="text/css">'+
			    '<link href="http://maxcdn.bootstrapcdn.com/bootstrap/3.3.4/css/bootstrap.min.css" rel="stylesheet">'+
			     '</head>'+
			     
			     '<div id="QR-Code" class="container">'+
			     '<div onload="myFunction()">'+'</div>'+
			     '<div class="panel-body" align="center">'+
			     
						
			     			'<button id="play" style="display: none;">'+'</button>'+
			                '<button id="stopAll" style="display: none;">'+'</button>'+
			                
			                '<div class="col-md-6" style="text-align: center;">'+
			                '<div class="well" style="position: relative;display: inline-block;">'+
		                    '<canvas id="qr-canvas" width="240" height="220"></canvas>'+
		                        
		                    '<div class="scanner-laser laser-rightTop" style="opacity: 0.5;">'+'</div>'+
		                    '<div class="scanner-laser laser-leftBottom" style="opacity: 0.5;">'+'</div>'+
		                    '<div class="scanner-laser laser-leftTop" style="opacity: 0.5;">'+'</div>'+
		                    '<div class="scanner-laser laser-rightBottom" style="opacity: 0.5;">'+'</div>'+
		                  
		                '</div>'+
		                
		                '<div class="well" style="position: relative;" >'+
                        '<label id="zoom-value" width="100">Zoom: 2</label>'+
                        '<input type="range" id="zoom" value="20" min="10" max="30" onchange="Page.changeZoom();"/>'+
                        '</div>'+
		                
		               
		                    '<div id="result" class="thumbnail">'+
		                    '<div id="QR-Code" class="container" style="width:auto" align="center">'+' </div>'+
		                      '<h5>Scanned result</h5>'+
		                      '<p id="scanned-QR">'+
		                      
		                      '</p>'+
		          		                   
		                      '</div>'+

		     ' </div>'+
		    '</div>'+'</div>'
		    

				});
			     
			     
			     qrDialog.setTitle("BARCODE SCAN");
			    	qrDialog.removeAllContent();
			    	qrDialog.addContent(pageHTML);
			    	qrDialog.open();
			    	jQuery(function(){
			    		   jQuery('#play').click();
			    		});	
			      
				
								
			},
			actionCheck : function() {

				transactionAction = sap.ui.getCore().byId(
				"actionTextInput");
				var selectedAction = null;
				selectedAction = transactionAction.getSelectedItem().getText();
				var unitText = sap.ui.getCore().byId("unitTextInput");
				if (unitText.getValue() != null
						&& unitText.getValue() != '') {
					// Start Action Check
					if (selectedAction == 'Start') {

						eSignButton = null;
						eSignButton = new sap.m.Button({
							text : 'Sign In'										
						}).addStyleClass("buttonStyle");
						unitBox.addItem(eSignButton);
						if (eSignStartFlag) {
							addESignatureContents();

							eSignButton
							.attachPress(function() {
								var eSignData = {};
								var userid = eSignUserInput
								.getValue();
								var password = eSignUserPasswordInput
								.getValue();

								if (userid == '') {
									alert('Invalid User.');

								} else {
									if (password == '') {
										alert('Invalid Password.');
									} else {
										if(password == sessionPassword && userid == sessionUserId){
										eSignData.UserId = userid;
										eSignData.Password = password;
										eSignData.ESign = true;
										$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/login/loginService.xsjs",

											contentType : "application/json",
											data : JSON
											.stringify(eSignData),
											dataType : "json",

											success : function(
													response) {
												console
												.log(
														"Result==>",
														response);
												console
												.log(
														"Esign Response: ",
														response);
												console
												.log("Esign Response: "
														+ response);
												if (typeof response === "undefined") {

													console
													.log("Soming went wrong...Check with Administrator");
													console
													.log("Soming went wrong...Check with Administrator");
												} else {

													if (response === "loginSuccess") {
														console
														.log("Esign Response: "
																+ response);
														unitDialog.close();
														unitBox.removeItem(eSignButton);
														startUnit();

													} else {
														sap.m.MessageToast.show("Esign Response: "
																+ response);
													}
												}
											},
											error : function(
													response) {
												console.log(
														"Request Failed==>",
														response);
												console.log("Esign Response: "
														+ response);
											},

										});
										}else{	
											sap.m.MessageToast.show("Invalid User Id or Password."); 
										     }
									}

								}
							});

						} else {

							startUnit();
						}

					}

					// Complete Action Check
					if (selectedAction == 'Complete') {

						eSignButton = null;
						eSignButton = new sap.m.Button({
							text : 'Sign In'										
						}).addStyleClass("buttonStyle");

						unitBox.addItem(eSignButton);
						if (eSignCompleteFlag) {
							addESignatureContents();

							eSignButton
							.attachPress(function() {
								var eSignData = {};
								var userid = eSignUserInput
								.getValue();
								var password = eSignUserPasswordInput
								.getValue();

								if (userid == '') {
									// console.log(ValidationMessages.ATA_004_USER_ID_EMPTY);
									alert('Invalid User.');
								} else {
									if (password == '') {
										// console.log(ValidationMessages.ATA_005_PASSWORD_EMPTY);
										alert('Invalid Password.');
									} else {
										if(password == sessionPassword && userid == sessionUserId){
										eSignData.UserId = userid;
										eSignData.Password = password;
										eSignData.ESign = true;
										$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/login/loginService.xsjs",

											contentType : "application/json",
											data : JSON
											.stringify(eSignData),
											dataType : "json",

											success : function(
													response) {
												console
												.log(
														"Result==>",
														response);
												console
												.log(
														"Esign Response: ",
														response);
												console
												.log("Esign Response: "
														+ response);
												if (typeof response === "undefined") {

													console
													.log("Soming went wrong...Check with Administrator");
												} else {

													if (response === "loginSuccess") {
														console
														.log("Esign Response: "
																+ response);

														unitDialog.close();
														unitBox.removeItem(eSignButton);
														completeAction();

													} else {
														console
														.log("Esign Response: "
																+ response);
													}
												}
											},
											error : function(
													response) {
												console
												.log(
														"Request Failed==>",
														response);
												console
												.log("Esign Response: "
														+ response);
											},

										});
										}else{
											sap.m.MessageToast.show("Invalid User Id or Password."); 
										    }
									}

								}
							});

						} else {

							completeAction();
						}

					}
					// ScrapUnit Action Check
					if (selectedAction == 'Scrap') {

						var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
						eSignButton = null;
						eSignButton = new sap.m.Button({
							text : 'Sign In'										
						}).addStyleClass("buttonStyle");

						unitBox.addItem(eSignButton);
						if (eSignScrapFlag) {
							addESignatureContents();

							eSignButton
							.attachPress(function() {

								var eSignData = {};
								var userid = eSignUserInput
								.getValue();
								var password = eSignUserPasswordInput
								.getValue();

								if (userid == '') {
									alert('Invalid User.');

								} else {
									if (password == '') {
										alert('Invalid Password.');
									} else {
										if(password == sessionPassword && userid == sessionUserId){
										eSignData.UserId = userid;
										eSignData.Password = password;
										eSignData.ESign = true;

										$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/login/loginService.xsjs",

											contentType : "application/json",
											data : JSON
											.stringify(eSignData),
											dataType : "json",

											success : function(
													response) {
												console
												.log(
														"Result==>",
														response);
												console
												.log(
														"Esign Response: ",
														response);

												if (typeof response === "undefined") {

													console
													.log("Soming went wrong...Check with Administrator");

												} else {

													if (response === "loginSuccess") {
														console
														.log("Esign Response: "
																+ response);
														unitDialog.close();
														unitBox.removeItem(eSignButton);
														var reasonCodeData = {};
														reasonCodeData.EntityName = "ReasonCodes";
														reasonCodeData.Condition = [
														                            {
														                            	ColumnName : "Category",
														                            	Value : "SCRAP"
														                            },
														                            {
														                            	ColumnName : "Operations.OperationName",
														                            	Value : SHOPFLOOR_OPERATION_NAME
														                            } ];

														reasonCodeData.OrderBy = [ {
															ColumnName : "ReasonCodesName",
															Desc : false
														} ];
														$
														.ajax({
															type : "POST",
															url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

															contentType : "application/json",
															data : JSON
															.stringify(reasonCodeData),
															dataType : "json",

															success : function(
																	data) {

																if (data != null && data.length > 0) {
																	reasonCodeComboModel.setData({
																		reasonCodeNameList : data
																	});
																	console.log('cols-'
																			+ reasonCodeComboModel
																			.getJSON());
																	sap.ui.getCore().setModel(
																			reasonCodeComboModel,
																	"reasonCodeNameList");

																	scrapReasonCode
																	.bindItems(
																			"reasonCodeNameList>/reasonCodeNameList",
																			reasonCodeTemplate);

																	unitDialog.removeAllContent();
																	unitDialog.addContent(scrapBox);
																	unitDialog.open();

																	console.log('values binded');
																	unitDialog.setTitle("Reason Code Required");

																} else {
																	console.log("Scrap Reason Codes not avaliable.");
																}


															},
															error : function(response) {
																console.log("Request Failed==>",
																		response);

															}

														});

													} 
												}
											}

										});
									}else{
										sap.m.MessageToast.show("Invalid User Id or Password."); 
									    }
									}
								}
							});

						} else {

							var reasonCodeData = {};
							reasonCodeData.EntityName = "ReasonCodes";
							reasonCodeData.Condition = [
							                            {
							                            	ColumnName : "Category",
							                            	Value : "SCRAP"
							                            },
							                            {
							                            	ColumnName : "Operations.OperationName",
							                            	Value : SHOPFLOOR_OPERATION_NAME
							                            } ];

							reasonCodeData.OrderBy = [ {
								ColumnName : "ReasonCodesName",
								Desc : false
							} ];
							$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

								contentType : "application/json",
								data : JSON
								.stringify(reasonCodeData),
								dataType : "json",

								success : function(data) {

									reasonCodeComboModel
									.setData({
										reasonCodeNameList : data
									});
									console
									.log('cols-'
											+ reasonCodeComboModel
											.getJSON());
									sap.ui
									.getCore()
									.setModel(
											reasonCodeComboModel,
									"reasonCodeNameList");

									scrapReasonCode
									.bindItems(
											"reasonCodeNameList>/reasonCodeNameList",
											reasonCodeTemplate);

									console
									.log('values binded');
								}
							});

							unitDialog.removeAllContent();
							unitDialog.addContent(scrapBox);
							unitDialog.open();
							unitDialog.setTitle("Reason Code Required");

						}

					}

					// HoldUnit Action Check
					if (selectedAction == 'Hold') {

						eSignButton = null;
						eSignButton = new sap.m.Button({
							text : 'Sign In'										
						}).addStyleClass("buttonStyle");

						unitBox.addItem(eSignButton);
						if (eSignHoldFlag) {
							addESignatureContents();
							eSignButton
							.attachPress(function() {
								var eSignData = {};
								var userid = eSignUserInput
								.getValue();
								var password = eSignUserPasswordInput
								.getValue();

								if (userid == '') {
									alert('Invalid User.');

								} else {
									if (password == '') {
										alert('Invalid Password.');
									} else {
										if(password == sessionPassword && userid == sessionUserId){
										eSignData.UserId = userid;
										eSignData.Password = password;
										eSignData.ESign = true;
										$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/login/loginService.xsjs",

											contentType : "application/json",
											data : JSON
											.stringify(eSignData),
											dataType : "json",

											success : function(
													response) {
												console
												.log(
														"Result==>",
														response);
												console
												.log(
														"Esign Response: ",
														response);
												if (typeof response === "undefined") {

													console
													.log("Soming went wrong...Check with Administrator");
												} else {

													if (response === "loginSuccess") {
														console
														.log("Esign Response: "
																+ response);
														unitDialog.close();
														unitBox.removeItem(eSignButton);
														var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
														var reasonCodeData = {};
														reasonCodeData.EntityName = "ReasonCodes";
														reasonCodeData.Condition = [
														                            {
														                            	ColumnName : "Category",
														                            	Value : "HOLD"
														                            },
														                            {
														                            	ColumnName : "Operations.OperationName",
														                            	Value : SHOPFLOOR_OPERATION_NAME
														                            } ];

														reasonCodeData.OrderBy = [ {
															ColumnName : "ReasonCodesName",
															Desc : false
														} ];

														$
														.ajax({
															type : "POST",
															url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

															contentType : "application/json",
															data : JSON
															.stringify(reasonCodeData),
															dataType : "json",

															success : function(
																	data) {
																reasonCodeComboModel
																.setData({
																	reasonCodeNameList : data
																});
																console
																.log('cols-'
																		+ reasonCodeComboModel
																		.getJSON());
																sap.ui
																.getCore()
																.setModel(
																		reasonCodeComboModel,
																"reasonCodeNameList");

																holdReasonCode
																.bindItems(
																		"reasonCodeNameList>/reasonCodeNameList",
																		reasonCodeTemplate);
																console
																.log('values binded');
																unitDialog.removeAllContent();
																unitDialog.addContent(holdBox);
																unitDialog.open();
																unitDialog.setTitle("Reason Code Required");
															},
															error : function(
																	response) {
																console
																.log(
																		"Request Failed==>",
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

													} else {
														console
														.log("Esign Response: "
																+ response);
													}
												}
											},
											error : function(
													response) {
												console
												.log(
														"Request Failed==>",
														response);
												console
												.log("Esign Response: "
														+ response);
											},

										});
										}else{
											sap.m.MessageToast.show("Invalid User Id or Password."); 
										    }
									}
								}
							});

						} else {

							var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
							var reasonCodeData = {};
							reasonCodeData.EntityName = "ReasonCodes";
							reasonCodeData.Condition = [
							                            {
							                            	ColumnName : "Category",
							                            	Value : "HOLD"
							                            },
							                            {
							                            	ColumnName : "Operations.OperationName",
							                            	Value : SHOPFLOOR_OPERATION_NAME
							                            } ];

							reasonCodeData.OrderBy = [ {
								ColumnName : "ReasonCodesName",
								Desc : false
							} ];

							$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

								contentType : "application/json",
								data : JSON
								.stringify(reasonCodeData),
								dataType : "json",

								success : function(data) {
									reasonCodeComboModel
									.setData({
										reasonCodeNameList : data
									});
									console
									.log('cols-'
											+ reasonCodeComboModel
											.getJSON());
									sap.ui
									.getCore()
									.setModel(
											reasonCodeComboModel,
									"reasonCodeNameList");

									holdReasonCode
									.bindItems(
											"reasonCodeNameList>/reasonCodeNameList",
											reasonCodeTemplate);
									console
									.log('values binded');

									unitDialog.removeAllContent();
									unitDialog.addContent(holdBox);
									unitDialog.open();
									unitDialog.setTitle("Reason Code Required");
								},
								error : function(response) {
									console
									.log(
											"Request Failed==>",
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
						}

					}

					// Release Action Check
					if (selectedAction == 'Release') {
						eSignButton = null;
						eSignButton = new sap.m.Button({
							text : 'Sign In'										
						}).addStyleClass("buttonStyle");

						unitBox.addItem(eSignButton);
						if (eSignReleaseFlag) {
							addESignatureContents();
							eSignButton
							.attachPress(function() {
								var eSignData = {};
								var userid = eSignUserInput
								.getValue();
								var password = eSignUserPasswordInput
								.getValue();

								if (userid == '') {
									alert('Invalid User.');

								} else {
									if (password == '') {
										alert('Invalid Password.');
									} else {
										if(password == sessionPassword && userid == sessionUserId){
										eSignData.UserId = userid;
										eSignData.Password = password;
										eSignData.ESign = true;
										$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/login/loginService.xsjs",

											contentType : "application/json",
											data : JSON
											.stringify(eSignData),
											dataType : "json",

											success : function(
													response) {
												console
												.log(
														"Result==>",
														response);
												console
												.log(
														"Esign Response: ",
														response);

												if (typeof response === "undefined") {

													console
													.log("Soming went wrong...Check with Administrator");
												} else {

													if (response === "loginSuccess") {
														unitDialog.close();
														unitBox.removeItem(eSignButton);
														console
														.log("Esign Response: "
																+ response);
														var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
														var reasonCodeData = {};
														reasonCodeData.EntityName = "ReasonCodes";
														reasonCodeData.Condition = [
														                            {
														                            	ColumnName : "Category",
														                            	Value : "RELEASE"
														                            },
														                            {
														                            	ColumnName : "Operations.OperationName",
														                            	Value : SHOPFLOOR_OPERATION_NAME
														                            } ];

														reasonCodeData.OrderBy = [ {
															ColumnName : "ReasonCodesName",
															Desc : false
														} ];
														$
														.ajax({
															type : "POST",
															url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

															contentType : "application/json",
															data : JSON
															.stringify(reasonCodeData),
															dataType : "json",

															success : function(
																	data) {
																reasonCodeComboModel
																.setData({
																	reasonCodeNameList : data
																});
																console
																.log('cols-'
																		+ reasonCodeComboModel
																		.getJSON());
																sap.ui
																.getCore()
																.setModel(
																		reasonCodeComboModel,
																"reasonCodeNameList");

																releaseReasonCode
																.bindItems(
																		"reasonCodeNameList>/reasonCodeNameList",
																		reasonCodeTemplate);

																console
																.log('values binded');

																unitDialog.removeAllContent();
																unitDialog.addContent(releaseBox);
																unitDialog.open();
																unitDialog.setTitle("Reason Code Required");
															},
															error : function(
																	response) {
																console
																.log(
																		"Request Failed==>",
																		response);
																if (response.responseText
																		.indexOf('<html>') == -1)
																	console
																	.log(JSON
																			.stringify(response.responseText));
																else
																	console
																	.log("Invalid Service Name");
															},

														});

													} else {
														console
														.log("Esign Response: "
																+ response);
													}
												}
											},
											error : function(
													response) {
												console
												.log(
														"Request Failed==>",
														response);
												console
												.log("Esign Response: "
														+ response);
											},

										});
									}else{
										sap.m.MessageToast.show("Invalid User Id or Password."); 
									    }
										
									}
								}
							});

						} else {

							var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
							var reasonCodeData = {};
							reasonCodeData.EntityName = "ReasonCodes";
							reasonCodeData.Condition = [
							                            {
							                            	ColumnName : "Category",
							                            	Value : "RELEASE"
							                            },
							                            {
							                            	ColumnName : "Operations.OperationName",
							                            	Value : SHOPFLOOR_OPERATION_NAME
							                            } ];

							reasonCodeData.OrderBy = [ {
								ColumnName : "ReasonCodesName",
								Desc : false
							} ];
							$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

								contentType : "application/json",
								data : JSON
								.stringify(reasonCodeData),
								dataType : "json",

								success : function(data) {
									reasonCodeComboModel
									.setData({
										reasonCodeNameList : data
									});
									console
									.log('cols-'
											+ reasonCodeComboModel
											.getJSON());
									sap.ui
									.getCore()
									.setModel(
											reasonCodeComboModel,
									"reasonCodeNameList");

									releaseReasonCode
									.bindItems(
											"reasonCodeNameList>/reasonCodeNameList",
											reasonCodeTemplate);

									console
									.log('values binded');

									unitDialog.removeAllContent();
									unitDialog.addContent(releaseBox);
									unitDialog.open();
									unitDialog.setTitle("Reason Code Required");
								},
								error : function(response) {
									console
									.log(
											"Request Failed==>",
											response);
									if (response.responseText
											.indexOf('<html>') == -1)
										console
										.log(JSON
												.stringify(response.responseText));
									else
										console
										.log("Invalid Service Name");
								},

							});
						}

					}
				} else {
					sap.m.MessageToast.show('Empty Unit.');
				}
			},
			
			onChangeSearch:function(){
				
				refreshTable();
			}

			
			
			
			
		});

//Start Unit Action
function startUnit() {

	var unitText = sap.ui.getCore().byId("unitTextInput");
	var filterValue = unitText.getValue();
	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	viewData.Match = {
			UnitKey : {
				UnitNumber : filterValue
			}
	};
	viewData.Projection = {
			UnitKey : {
				UnitNumber : true
			},
			Status : true,
			UnitStatusKey : true,
			QtyStarted : true,
			QtyCreated : true,
			// PlanCreationTime:true,
			UnitKey : {
				UnitNumber : true,
				UnitKey : true,
				PartKey : true,
				OrderItemObj : {
					OrderKey : {
						OrderNumber : true
					}
				}
			}
	};
	$
	.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",
		success : function(data) {
			if (data[0] == null) {
				console.log('No records selected or Found.');
				sap.m.MessageToast.show('No records selected or Found.');
			} else {
				var status = data[0].Status;
				console.log("Current Status:" + status);
				if (status == "UNIT_QUEUED") {
					var aUrl1 = '/AtachiNGIMES/xsds/shopfloor/StandardActionsService.xsjs?';

					aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
					aUrl1 = addURLParams(aUrl1, 'unitKey',
							data[0].UnitStatusKey);
					aUrl1 = addURLParams(aUrl1, 'currentOperationName',
							SHOPFLOOR_OPERATION_NAME);
					aUrl1 = addURLParams(aUrl1, 'ESignature',
							eSignUserInput.getValue());
					// Transaction related parameters

					aUrl1 = addURLParams(aUrl1, 'equipmentName',
							CONTEXT_OBJECT.equipmentName);
					aUrl1 = addURLParams(aUrl1, 'operationName',
							CONTEXT_OBJECT.operationName);
					aUrl1 = addURLParams(aUrl1, 'productionLine',
							CONTEXT_OBJECT.productionLineName);
					aUrl1 = addURLParams(aUrl1, 'workFlowName',
							CONTEXT_OBJECT.workFlowName);
					aUrl1 = addURLParams(aUrl1, 'factoryId',
							CONTEXT_OBJECT.factoryName);
					aUrl1 = addURLParams(aUrl1, 'employeeId',
							sessionUserId);

					$
					.ajax({
						url : aUrl1,
						method : 'GET',

						success : function(myTxt) {

							if (myTxt == undefined) {
								console
								.log('undefined value from server');
							} else {
								sap.m.MessageToast
								.show('Unit Started Successfully.');

								refreshTable();

							}
						},
						error : function(jqXHR, textStatus,
								errorThrown) {
							if (jqXHR.responseText == undefined) {
								console
								.log('undefined value from server');
							} else {

								console.log(jqXHR.responseText);
							}
						}
					});

				} else {
					sap.m.MessageToast
					.show("This unit in " + status
							+ " status, So this action not allowed");
				}
			}
		}
	});

}

//Complete Unit Action
function completeUnitAction() 
{
	
	var unitText = sap.ui.getCore().byId("unitTextInput");
	var filterValue = unitText.getValue();
	completeButton.setEnabled(false);
	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	viewData.Match = {
			UnitKey : {
				UnitNumber : filterValue
			}
	};
	viewData.Projection = {
			UnitKey : {
				UnitNumber : true
			},
			Status : true,
			UnitStatusKey : true,
			QtyStarted : true,
			QtyCreated : true,
			// PlanCreationTime:true,
			UnitKey : {
				UnitNumber : true,
				UnitKey : true,
				PartKey : true,
				OrderItemObj : {
					OrderKey : {
						OrderNumber : true
					}
				}
			}
	};
	$
	.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",
		success : function(data) {
			completeButton.setEnabled(true);
			if (data[0] == null) {
				console.log('No records selected or Found.');
			} else {
				var status = data[0].Status;
				console.log("Current Status:" + status);

				if (status == "UNIT_STARTED") {

					var aUrl1 = '/AtachiNGIMES/xsds/shopfloor/StandardActionsService.xsjs?';

					aUrl1 = addURLParams(aUrl1, 'cmd', 'completeUnit');

					aUrl1 = addURLParams(aUrl1, 'unitKey',
							data[0].UnitStatusKey);
					aUrl1 = addURLParams(aUrl1, 'currentOperationName',
							SHOPFLOOR_OPERATION_NAME);
					aUrl1 = addURLParams(aUrl1, 'completionReason',
							reasonCodeComplete.getSelectedItem().getText());
					if(reasonCodeComplete.getSelectedItem().getText() == 'FAIL'){
						aUrl1 = addURLParams(aUrl1, 'defectReason',
								defectCode.getSelectedItem().getText());
					}
					/*aUrl1 = addURLParams(aUrl1, 'defectReason',
									defectCode.getSelectedItem().getText());*/

					aUrl1 = addURLParams(aUrl1, 'ESignature',
							eSignUserInput.getValue());
					aUrl1 = addURLParams(aUrl1, 'contextId',
							CONTEXT_OBJECT.ContextId);

					// Transaction related parameters

					aUrl1 = addURLParams(aUrl1, 'equipmentName',
							CONTEXT_OBJECT.EquipmentName);
					aUrl1 = addURLParams(aUrl1, 'operationName',
							CONTEXT_OBJECT.OperationName);
					aUrl1 = addURLParams(aUrl1, 'productionLine',
							CONTEXT_OBJECT.ProductionLineName);
					aUrl1 = addURLParams(aUrl1, 'workFlowName',
							CONTEXT_OBJECT.WorkFlowName);
					aUrl1 = addURLParams(aUrl1, 'factoryId',
							CONTEXT_OBJECT.FactoryName);
					aUrl1 = addURLParams(aUrl1, 'employeeId',
							sessionUserId);

					console.log("Request Url=" + aUrl1);

					$
					.ajax({
						url : aUrl1,
						method : 'GET',

						success : function(myTxt) {

							completeButton.setEnabled(true);
							if (myTxt == undefined) {
								console
								.log('undefined value from server');
							} else {

								unitDialog.close();								
								sap.m.MessageToast.show(myTxt);
								refreshTable();

							}
						},
						error : function(jqXHR, textStatus,
								errorThrown) {
							completeButton.setEnabled(true);
							if (jqXHR.responseText == undefined) {
								console
								.log('undefined value from server');
							} else {

								console.log(jqXHR.responseText);

							}
						}
					});

				} else {
					sap.m.MessageToast
					.show("This unit in " + status
							+ " status, So this action not allowed");
				}
			}
		}
	});
	
}

//Scrap Unit Action
function scrapUnit() {
	var unitText = sap.ui.getCore().byId("unitTextInput");
	var filterValue = unitText.getValue();
	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	viewData.Match = {
			UnitKey : {
				UnitNumber : filterValue
			}
	};
	viewData.Projection = {
			UnitKey : {
				UnitNumber : true
			},
			Status : true,
			UnitStatusKey : true,
			QtyStarted : true,
			QtyCreated : true,
			// PlanCreationTime:true,
			UnitKey : {
				UnitNumber : true,
				UnitKey : true,
				PartKey : true,
				OrderItemObj : {
					OrderKey : {
						OrderNumber : true
					}
				}
			}
	};
	$
	.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",
		success : function(data) {
			if (data[0] == null) {
				console.log('Invalid Unit Number.');
			} else {
				var status = data[0].Status;
				console.log("Current Status:" + status);

				if (status == "UNIT_STARTED") {

					var reasonCodesName = scrapReasonCode
					.getSelectedItem().getText();

					var aUrl1 = '/AtachiNGIMES/xsds/shopfloor/StandardActionsService.xsjs?';

					aUrl1 = addURLParams(aUrl1, 'cmd', 'scrapUnit');

					aUrl1 = addURLParams(aUrl1, 'unitKey',
							data[0].UnitStatusKey);
					aUrl1 = addURLParams(aUrl1, 'currentOperationName',
							SHOPFLOOR_OPERATION_NAME);
					aUrl1 = addURLParams(aUrl1, 'scrapReason',
							reasonCodesName);
					aUrl1 = addURLParams(aUrl1, 'ESignature',
							eSignUserInput.getValue());
					aUrl1 = addURLParams(aUrl1, 'contextId',
							CONTEXT_OBJECT.ContextId);
					// Transaction related parameters

					aUrl1 = addURLParams(aUrl1, 'equipmentName',
							CONTEXT_OBJECT.EquipmentName);
					aUrl1 = addURLParams(aUrl1, 'operationName',
							CONTEXT_OBJECT.OperationName);
					aUrl1 = addURLParams(aUrl1, 'productionLine',
							CONTEXT_OBJECT.ProductionLineName);
					aUrl1 = addURLParams(aUrl1, 'workFlowName',
							CONTEXT_OBJECT.WorkFlowName);
					aUrl1 = addURLParams(aUrl1, 'factoryId',
							CONTEXT_OBJECT.FactoryName);
					aUrl1 = addURLParams(aUrl1, 'employeeId',
							sessionUserId);

					console.log("Request Url=" + aUrl1);

					$
					.ajax({
						url : aUrl1,
						method : 'GET',

						success : function(myTxt) {

							if (myTxt == undefined) {
								console
								.log('undefined value from server');
							} else {

								sap.m.MessageToast.show(myTxt);
								closeAll();
								refreshTable();

							}
						},
						error : function(jqXHR, textStatus,
								errorThrown) {
							if (jqXHR.responseText == undefined) {
								console
								.log('undefined value from server');
							} else {

								console.log(jqXHR.responseText);

							}
						}
					});

				} else {
					sap.m.MessageToast
					.show("This unit in " + status
							+ " status, So this action not allowed");
				}

			}
		}
	});
}

//Hold Unit Action
function holdUnit() {

	var unitText = sap.ui.getCore().byId("unitTextInput");
	var filterValue = unitText.getValue();

	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	viewData.Match = {
			UnitKey : {
				UnitNumber : filterValue
			}
	};
	viewData.Projection = {
			UnitKey : {
				UnitNumber : true
			},
			Status : true,
			UnitStatusKey : true,
			QtyStarted : true,
			QtyCreated : true,
			// PlanCreationTime:true,
			UnitKey : {
				UnitNumber : true,
				UnitKey : true,
				PartKey : true,
				OrderItemObj : {
					OrderKey : {
						OrderNumber : true
					}
				}
			}
	};
	$
	.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",
		success : function(data) {
			if (data[0] == null) {
				console.log('No records selected or Found.');
			} else {
				var status = data[0].Status;
				console.log("Current Status:" + status);

				if (status == "UNIT_STARTED") {
					var reasonCodesName = holdReasonCode
					.getSelectedItem().getText();
					var aUrl1 = '/AtachiNGIMES/xsds/shopfloor/StandardActionsService.xsjs?';

					aUrl1 = addURLParams(aUrl1, 'cmd', 'holdUnit');

					aUrl1 = addURLParams(aUrl1, 'unitKey',
							data[0].UnitStatusKey);
					aUrl1 = addURLParams(aUrl1, 'currentOperationName',
							SHOPFLOOR_OPERATION_NAME);
					aUrl1 = addURLParams(aUrl1, 'holdReleaseReason',
							reasonCodesName);
					aUrl1 = addURLParams(aUrl1, 'qty',
							data[0].QtyStarted);
					aUrl1 = addURLParams(aUrl1, 'ESignature',
							eSignUserInput.getValue());
					aUrl1 = addURLParams(aUrl1, 'contextId',
							CONTEXT_OBJECT.ContextId);
					// Transaction related parameters

					aUrl1 = addURLParams(aUrl1, 'equipmentName',
							CONTEXT_OBJECT.EquipmentName);
					aUrl1 = addURLParams(aUrl1, 'operationName',
							CONTEXT_OBJECT.OperationName);
					aUrl1 = addURLParams(aUrl1, 'productionLine',
							CONTEXT_OBJECT.ProductionLineName);
					aUrl1 = addURLParams(aUrl1, 'workFlowName',
							CONTEXT_OBJECT.WorkFlowName);
					aUrl1 = addURLParams(aUrl1, 'factoryId',
							CONTEXT_OBJECT.FactoryName);
					aUrl1 = addURLParams(aUrl1, 'employeeId',
							sessionUserId);

					console.log("Request Url=" + aUrl1);

					$
					.ajax({
						url : aUrl1,
						method : 'GET',

						success : function(myTxt) {

							if (myTxt == undefined) {
								console
								.log('undefined value from server');
							} else {

								sap.m.MessageToast.show(myTxt);
								closeAll();
								refreshTable();

							}
						},
						error : function(jqXHR, textStatus,
								errorThrown) {
							if (jqXHR.responseText == undefined) {
								console
								.log('undefined value from server');
							} else {

								console.log(jqXHR.responseText);

							}
						}
					});

				} else {
					sap.m.MessageToast
					.show("This unit in " + status
							+ " status, So this action not allowed");
				}

			}
		}
	});

}

//Release Unit Action
function releaseUnit() {
	var unitText = sap.ui.getCore().byId("unitTextInput");
	var filterValue = unitText.getValue();
	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	viewData.Match = {
			UnitKey : {
				UnitNumber : filterValue
			}
	};
	viewData.Projection = {
			UnitKey : {
				UnitNumber : true
			},
			Status : true,
			UnitStatusKey : true,
			QtyStarted : true,
			QtyCreated : true,
			// PlanCreationTime:true,
			UnitKey : {
				UnitNumber : true,
				UnitKey : true,
				PartKey : true,
				OrderItemObj : {
					OrderKey : {
						OrderNumber : true
					}
				}
			}
	};
	$
	.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",
		success : function(data) {
			if (data[0] == null) {
				console.log('No records selected or Found.');
			} else {
				var status = data[0].Status;
				console.log("Current Status:" + status);
				var reasonCodesName = releaseReasonCode
				.getSelectedItem().getText();
				if (status == "UNIT_ON_HOLD") {

					var aUrl1 = '/AtachiNGIMES/xsds/shopfloor/StandardActionsService.xsjs?';

					aUrl1 = addURLParams(aUrl1, 'cmd', 'releaseUnit');

					aUrl1 = addURLParams(aUrl1, 'unitKey',
							data[0].UnitStatusKey);
					aUrl1 = addURLParams(aUrl1, 'currentOperationName',
							SHOPFLOOR_OPERATION_NAME);
					aUrl1 = addURLParams(aUrl1, 'holdReleaseReason',
							reasonCodesName);
					aUrl1 = addURLParams(aUrl1, 'ESignature',
							eSignUserInput.getValue());
					aUrl1 = addURLParams(aUrl1, 'contextId',
							CONTEXT_OBJECT.ContextId);
					// Transaction related parameters

					aUrl1 = addURLParams(aUrl1, 'equipmentName',
							CONTEXT_OBJECT.EquipmentName);
					aUrl1 = addURLParams(aUrl1, 'operationName',
							CONTEXT_OBJECT.OperationName);
					aUrl1 = addURLParams(aUrl1, 'productionLine',
							CONTEXT_OBJECT.ProductionLineName);
					aUrl1 = addURLParams(aUrl1, 'workFlowName',
							CONTEXT_OBJECT.WorkFlowName);
					aUrl1 = addURLParams(aUrl1, 'factoryId',
							CONTEXT_OBJECT.FactoryName);
					aUrl1 = addURLParams(aUrl1, 'employeeId',
							sessionUserId);

					console.log("Request Url=" + aUrl1);

					$
					.ajax({
						url : aUrl1,
						method : 'GET',

						success : function(myTxt) {

							if (myTxt == undefined) {
								console
								.log('undefined value from server');
							} else {

								sap.m.MessageToast.show(myTxt);
								closeAll();
								refreshTable();

							}
						},
						error : function(jqXHR, textStatus,
								errorThrown) {
							if (jqXHR.responseText == undefined) {
								console
								.log('undefined value from server');
							} else {

								console.log(jqXHR.responseText);

							}
						}
					});

				} else {
					sap.m.MessageToast
					.show("This unit in " + status
							+ " status, So this action not allowed");
				}

			}
		}
	});

}



//refresh table contents

var unitModel = new sap.ui.model.json.JSONModel();

function refreshTable() {
	//console.log("aaaaa");
	var unitTable = sap.ui.getCore().byId("oTable");
	var unitText = sap.ui.getCore().byId("unitTextInput");
	actionTemplate = new sap.ui.core.ListItem({
		text : "{actionCombine>UnitNumber}"
	});
	var oTemplate = new sap.m.ColumnListItem({
		// type : "Navigation",
		unread : false,
		vAlign : "Middle",
		cells : [ new sap.m.Text({
			text : "{UnitKey/UnitNumber}",
			wrapping : false
		}).addStyleClass("tableText"), new sap.m.Text({
			text : "{UnitKey/OrderItemObj/OrderKey/OrderNumber}",
			wrapping : false
		}).addStyleClass("tableText"), new sap.m.Text({
			text : "{Status}",
			wrapping : false
		}).addStyleClass("tableText"), new sap.m.Text({
			text : "{QtyCreated}",
			wrapping : true
		}).addStyleClass("tableText"), new sap.m.Text({
			text : "{QtyStarted}",
			wrapping : true
		}).addStyleClass("tableText"), new sap.m.Text({
			text : "{Age}",
			wrapping : true
		}).addStyleClass("tableText") ]
	});
	// loading data in table and combobox
	
	
	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	viewData.Condition = [ {
		ColumnName : "Status",
		Value : "UNIT_QUEUED",
		ConType : "or"
	}, {
		ColumnName : "Status",
		Value : "UNIT_ON_HOLD",
		ConType : "or"
	}, {
		ColumnName : "Status",
		Value : "UNIT_STARTED",
		ConType : "or"
	}, {
		ColumnName : "CurrentOperationName",
		Value : SHOPFLOOR_OPERATION_NAME,
		ConType : "and"
	},{
		ColumnName : "SelfProcessingAllowed",
		Value : "TRUE",ConType : "and"
	}
	];

	if(unitText.getValue()!=""){
		viewData.Match      = {UnitKey : {UnitNumber : unitText.getValue()}};
	}else{
		sap.m.MessageToast.show("Invalid Unit Number");
	}
	 viewData.TimeZone    = [{ColumnName :"PlannedCompletionDate"}];
	 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
	 
	
	// , "UNIT_STARTED", "UNIT_ON_HOLD"
	viewData.OrderBy = [ {ColumnName :
		"CreationTime",Desc:false}];
	viewData.Projection = {
			CurrentOperationName : true,
			CreationTime :true,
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
		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryServiceByAge.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {
			unitModel.setData({
				unitRows : data
			});
			unitTable.setModel(unitModel);
			unitTable.bindAggregation("items", {
				path : "/unitRows",
				template : oTemplate
			});
			var button = ["Start","Complete","Hold","Scrap","Release"];
			transactionAction.removeAllItems();
			for(var index = 0 ; index < button.length;index++){
				transactionAction.addItem(new sap.ui.core.ListItem({text : button[index]}));
			}
			
			console.log("Unit Table Refreshed");
			

		
		},
		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
	

//	unitText.setValue("");


}




function addURLParams(url, paranName, paramValue) {
	url = url + paranName + '=' + paramValue + '&';

	return url;
}

function closeAll() {

	unitDialog.close();
	unitText.setText("");
	defectCode.removeAllItems();
	reasonCodeComplete.removeAllItems();
	scrapReasonCode.removeAllItems();
	holdReasonCode.removeAllItems();
	releaseReasonCode.removeAllItems();

}

function completeAction() {

	reasonCodeComplete.removeAllItems();
	var jsonCompletionReason = {};
	jsonCompletionReason.EntityName = "WorkflowStep";
	jsonCompletionReason.Condition = [ {
		ColumnName : "WorkflowNameParam.WorkflowName",
		Value : WORKFLOW_NAME
	}, {
		ColumnName : "SourceName",
		Value : SHOPFLOOR_OPERATION_NAME
	} ];
	jsonCompletionReason.Projection = {
			RightMiddleReason : true,
			TopCenterReason : true
	};

	var passFalg=false;
	$
	.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON
		.stringify(jsonCompletionReason),
		dataType : "json",

		success : function(data) {

			if (data != null && data.length > 0) {
				if (data[0].RightMiddleReason != null
						&& data[0].RightMiddleReason != "") {

					var targetReason1 = {};
					targetReason1.EntityName = "WorkflowDetails";
					targetReason1.Condition = [
					                           {
					                        	   ColumnName : "WorkflowName",
					                        	   Value : WORKFLOW_NAME
					                           },
					                           {
					                        	   ColumnName : "SourceConnectType",
					                        	   Value : "RightMiddle"
					                           },
					                           {
					                        	   ColumnName : "SourceOperationName",
					                        	   Value : SHOPFLOOR_OPERATION_NAME
					                           } ];
					targetReason1.Projection = {
							TargetOperationName : true
					};

					$
					.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

						contentType : "application/json",
						data : JSON
						.stringify(targetReason1),
						dataType : "json",

						success : function(
								innerData) {
							if (innerData != null
									&& innerData.length > 0
									&& innerData[0].TargetOperationName != null
									&& innerData[0].TargetOperationName != "") {
								reasonCodeComplete
								.addItem(new sap.ui.core.ListItem(
										{
											text : data[0].RightMiddleReason
										}));
								console
								.log("Reason code added="
										+ data[0].RightMiddleReason);
								if(data[0].RightMiddleReason == "PASS")
								{
									passFalg=true;
								}
								unitDialog.setTitle("Reason Code Required");


							}

						}
					});
				}

				if (data[0].TopCenterReason != null
						&& data[0].TopCenterReason != "") {

					var targetReason2 = {};
					targetReason2.EntityName = "WorkflowDetails";
					targetReason2.Condition = [
					                           {
					                        	   ColumnName : "WorkflowName",
					                        	   Value : WORKFLOW_NAME
					                           },
					                           {
					                        	   ColumnName : "SourceConnectType",
					                        	   Value : "TopCenter"
					                           },
					                           {
					                        	   ColumnName : "SourceOperationName",
					                        	   Value : SHOPFLOOR_OPERATION_NAME
					                           } ];
					targetReason2.Projection = {
							TargetOperationName : true
					};

					$
					.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

						contentType : "application/json",
						data : JSON
						.stringify(targetReason2),
						dataType : "json",

						success : function(
								innerData1) {
							if (innerData1 != null
									&& innerData1.length > 0
									&& innerData1[0].TargetOperationName != null
									&& innerData1[0].TargetOperationName != "") {
								reasonCodeComplete
								.addItem(new sap.ui.core.ListItem(
										{
											text : data[0].TopCenterReason
										}));
								console
								.log("Reason code added="
										+ data[0].TopCenterReason);
								if(passFalg)
								{
									reasonCodeComplete.setValue("PASS");


								}else
								{
									reasonCodeComplete.setValue(data[0].TopCenterReason);
									reasonCodeComplete.fireChange(data[0].TopCenterReason);
								}

							}

						},
					});
				}
				unitDialog.removeAllContent();
				unitDialog.addContent(completeBox);
				unitDialog.open();
			} else {
				console.log("Complete Reason Codes not avaliable.");
			}

		}
	});

}


