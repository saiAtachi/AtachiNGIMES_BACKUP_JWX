sap.ui.jsview(
				"app.view.FinishedMaterialMasterStorage",
				{

					getControllerName : function() {
						return "app.view.FinishedMaterialMasterStorage";
					},
					createContent : function(oController) {
						
						// Date variable declaration //
						  var composedDate = new Date();
					  console.log("Date Checking",composedDate);
					    var currentDate=composedDate.getDate();
					    var currentMonth=  composedDate.getMonth();
					    	currentMonth+=1;
					   var  currentYear=composedDate.getFullYear();
					  
					  var oData1 = {
						         minimumConstraint : currentYear+"-"+currentMonth+"-"+currentDate,
						         maximumConstraint : currentYear+"-"+currentMonth+"-"+currentDate,
						         displayDate : currentYear+"-"+currentMonth+"-"+currentDate,
						         displayDate1 : currentYear+"-"+currentMonth+"-"+currentDate,
						         displayDate2 : currentYear+"-"+currentMonth+"-"+currentDate,
						      };

						      var oModel = new sap.ui.model.json.JSONModel(oData1);
						      sap.ui.getCore().setModel(oModel);
						//////---Date Validation Code Start-----//////
								 sap.ui.getCore().attachValidationError(function(oEvent) {
								        var oElement = oEvent.getParameter("element");
								        var sMinDate = oModel.getProperty("/minimumConstraint");
								        var sMaxDate = oModel.getProperty("/maximumConstraint");
								        oElement.setValueState("Error");
								        sap.m.MessageToast.show("Please select the valid Date !");
								      });
								 sap.ui.getCore().attachValidationSuccess(function(oEvent) {
								        var oElement = oEvent.getParameter("element");
								        oElement.setValueState("None");
								      
								      });
								 //////---Date Validation Code End-----//////
						
						
						
						
						
						var ValidationRegex = {
									ATA_208_INTEGER_FLOAT :/^((\d+$)|(\d{1,10}\.(?=\d{1,5})))/
								};
						var finishedGoodKey =null;
						var approvedQty = null;
						var esignUserId = "";
							var esignValue = null;
					
						ValidationMessages = {ATA_0016_EMPTY:'This field must not be empty'};
						 var FinishedMaterialMasterpage = new sap.m.Page({
						      
						      title:"Finished Material Master Storage ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
						      showNavButton: true,
						      footer: oFooter,
						      navButtonTap: function()
						      {
						    	  if(saveLaunchPad!="" ){
										app.to("launchPad");
									}
									else{
									app.to("screenSelection");
									}
						      },
						      content: getControls()
						        }).addStyleClass("BackgroundStyle");
						      

						  return FinishedMaterialMasterpage;
						  function getControls() {
								var vbox = new sap.m.VBox({
									items : [
										    	productNameLabel = new sap.m.Text({text : "Product Name:"}).addStyleClass("label1"),
												productNameIdCombo=  new sap.m.ComboBox({width:'250px'}),
									         	batchNumberLabel = new sap.m.Text({text : "Batch No:",}).addStyleClass("label1"),
												batchNumberText = new sap.m.ComboBox({tooltip : "Batch No",width:'250px'}),
									         	plannedQtyLabel = new sap.m.Text({text : "Product Quantity:",}).addStyleClass("label1"),
												plannedQtyText = new sap.m.Input({tooltip : "Quantity",width:'250px',enabled:false}),
												pricePerLabel = new sap.m.Text({text : "Price Per:"}).addStyleClass("label1"),
												pricePerText = new sap.m.Input({tooltip : "Price ",width:'250px'}),
												customerNameLabel = new sap.m.Text({text : "Customer Name:"}).addStyleClass("label1"),
												customerNameCombo = new sap.m.ComboBox({tooltip : "Customer Name",width:'250px'}),
												customerOrderNumberLabel = new sap.m.Text({text : "Customer Order Number:"}).addStyleClass("label1"),
												customerOrderNumberCombo= new sap.m.Input({tooltip : "Customer Order Number",width:'250px'}),
												customerOrderDateLabel= new sap.m.Text({text : "Customer Order Date:",}).addStyleClass("label1"),
												customerOrderDateText = new sap.m.DatePicker({width:'260px',
								       
								        value: {
								            path:"/displayDate",
								            type: new sap.ui.model.type.Date({
								                pattern: "yyyy-MM-dd",
								                source: {
								                    pattern: "yyyy-MM-dd"
								                },
								                strictParsing: true
								              }, {
								              //  maximum: oModel.getProperty("/maximumConstraint"),
								                //minimum: oModel.getProperty("/minimumConstraint")
								              })
								        },
								        placeholder: "Select Date"
								      }),
												deliveryDateLabel = new sap.m.Text({text : "Delivery Date:"}).addStyleClass("label1"),	
												deliveryDateText = new sap.m.DatePicker({width:'260px',
								       
								        value: {
								            path:"/displayDate1",
								            type: new sap.ui.model.type.Date({
								                pattern: "yyyy-MM-dd",
								                source: {
								                    pattern: "yyyy-MM-dd"
								                },
								                strictParsing: true
								              }, {
								                //maximum: oModel.getProperty("/maximumConstraint"),
								                minimum: oModel.getProperty("/minimumConstraint")
								              })
								        },
								        placeholder: "Select Date"
								      }),
												shippingRemarksLabel = new sap.m.Text({
													text : "Shipping Remarks:",width:'250px'
												}).addStyleClass("label1"),
												shippingRemarksText = new sap.m.TextArea({
													tooltip : "Shipping Remarks",width:'250px'
												}),shippingInformationLabel = new sap.m.Label({
													text : "Shipping Information:"
												}).addStyleClass("label1"),
												shippingInformationText = new sap.m.TextArea({
													tooltip : "Shipping Information",width:'250px'
												}),
												finsihedMaterial = new sap.m.Button({type: sap.m.ButtonType.Emphasized,
												text : 'Create Finished Material',width:'250px',press:addweight
												}).addStyleClass("buttonStyle"),										
												approve = new sap.m.Button({type: sap.m.ButtonType.Emphasized,
													text : 'Authorized By',press:addApproval,editable:false
												}).addStyleClass("buttonStyle"),
												deliver = new sap.m.Button({type: sap.m.ButtonType.Emphasized,
													text : 'Deliver Product',press:deliver,editable:false
												}).addStyleClass("buttonStyle"),
												 panel =   new sap.m.Panel({
							                           content: [
							                      finishedTable = new sap.m.Table({
								      				    growing : true,
								      				    growingThreshold: 5,
								      				
								      				    inset : false,
								      				    mode: "SingleSelectLeft",
								      				    showUnread : true,
								      				    growingScrollToLoad : false,
								      				    selectionChange:function(oEvent) {}
								      				    })   
							                      ],
						                             width: screen.width+"px",
						                            
						                             }),
						                             scroll = new sap.m.ScrollContainer({
					      				 				  
						                            	 width : screen.width+"px",
						                                 horizontal : true,
						                                 vertical : true,						                                 		                            	 
					      				 					  
					      				 					}),
					      				 					scroll.addContent(finishedTable),
											],
									justifyContent : sap.m.FlexJustifyContent.Start,
									alignItems : sap.m.FlexAlignItems.Center
								});
								
							
								approve.setEnabled(false);	
								deliver.setEnabled(false);	

								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "BatchNumber"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "50%",
								      })); 
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "ProductName"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "50%",
								      })); 
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "ProductQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "60%",
								      })); 
								
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "ApprovedQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "60%",
								      })); 
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "RejectedQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "60%",
								      })); 
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "ProductStatus"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "50%",
								      })); 
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "Price"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "CreatedBy"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "ApprovedBy"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
								
							
								
								
								finishedTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "DeliveryDate"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "70%",
								      })); 
								
							
							
								
								FinishedTemplate = new sap.m.ColumnListItem({
									type : "Navigation",
									unread : false,
									vAlign : "Middle",
									cells : [ new sap.m.Text({
										text : "{BatchNumber}",
										wrapping : false
									}), new sap.m.Text({
										text : "{ProductName}",
										wrapping : false
									}), new sap.m.Text({
										text : "{Quantity}",
										wrapping : false
									}), new sap.m.Text({
										text : "{ApprovedQuantity}",
										wrapping : false
									}), new sap.m.Text({
										text : "{RejectedQuantity}",
										wrapping : false
									}), new sap.m.Text({
										text : "{ProductStatus}",
										wrapping : false
									}),
									new sap.m.Text({
										text : "{Price}",
										wrapping : false
									}),
									new sap.m.Text({
										text : "{CreatedBy}",
										wrapping : false
									}),
									new sap.m.Text({
										text : "{ApprovedBy}",
										wrapping : false
									}),
									new sap.m.Text({
										text : "{DeliveryDate}",
										wrapping : false
									}),
									
								
									
									]
								});  
								FINISHED_PROJECTION = {
										FinishedGoodKey : true,
										CustomerName : true,
										CustomerOrderNumber : true,
										CustomerOrderDate : true,
										ProductName : true,
										Quantity : true,
										Price : true,
										BatchNumber : true,
										DeliveryDate : true,
										ShippingRemarks : true,
										ShippingInstruction : true,
										ApprovedQuantity : true,
										RejectedQuantity:true,
										CreatedBy : true,
										ApprovedBy : true,
										ProductStatus : true
									};
								onInitLoad();
								onitDataLoad();
								loadProductName();								
								function onInitLoad()
								{
										 var equiLoad = {};											
										 equiLoad.EntityName  = "Customer";
										 equiLoad.Projection  = {CustomerName:true};
										 $.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
												contentType : "application/json",
												data : JSON.stringify(equiLoad),dataType : "json",
												success : function(equip)
												{ 	
													console.log("sample",equip);							
													var customerTemplate = new sap.ui.core.ListItem({text : "{customerFromPath>CustomerName}"});
													
													var customerModel = new sap.ui.model.json.JSONModel();
													customerModel.setData({customerPathRows : equip});
													sap.ui.getCore().setModel(customerModel,"customerFromPath");
													customerNameCombo.bindItems("customerFromPath>/customerPathRows",customerTemplate);
													
													/*for(var i=0;i<equip.length;i++)
														//if(equip.UnitKey!=undefined){
															customerNameCombo.addItem(new sap.ui.core.ListItem(
																{
																	text : equip[i].CustomerName
																}));
														//}
														if (equip[i] != null && equip[i].length > 0) {
															customerNameCombo.setSelectedItem(new sap.ui.core.ListItem(
																		{
																			text : equip[0].CustomerName
																		}));															
															customerNameCombo.fireChange();
													
														}*/
													
										        },error : function(response) 
										        {
												console.log("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													sap.m.MessageToast.show(JSON.stringify(response.responseText));
												else
													sap.m.MessageToast.show("Invalid Service Name");
											
								           }
								});
								}
								customerNameCombo.attachSelectionChange(function(oEvent)
										{
										console.log("ok");
										});
								function loadProductName()
								{
									var removeDuplicateArray = []; 
									productNameIdCombo.removeAllItems();
									var onChangeLoad = {};
									onChangeLoad.EntityName = "RuntimeUnitStatus";
									onChangeLoad.Match = {
										Status : "UNIT_FINISHED"
									};
									onChangeLoad.Projection = {
										UnitKey : {
											PartKey : {
												PartName : true,
												PartRevision : true
											}
										}
									};
									$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(onChangeLoad),
										dataType : "json",
										success : function(returnValue) {
											/*var uniqueNames = [];
											$.each(returnValue, function(i, el){
											    if($.inArray(el, uniqueNames) === -1) uniqueNames.push(el);
											});*/
											//console.log("uniqueNames",uniqueNames);
											for (var i = 0; i < returnValue.length; i++) {
												/*productNameIdCombo
														.addItem(new sap.ui.core.ListItem(
																{
																	text : returnValue[i].UnitKey.PartKey.PartName
																			+ "__"
																			+ returnValue[i].UnitKey.PartKey.PartRevision
																}));*/
												removeDuplicateArray[removeDuplicateArray.length]=returnValue[i].UnitKey.PartKey.PartName+"__"+returnValue[i].UnitKey.PartKey.PartRevision
										}
											var removeValue= removingDuplicates(removeDuplicateArray);
											for(var i=0;i<removeValue.length;i++){
												productNameIdCombo
												.addItem(new sap.ui.core.ListItem(
														{
															text :removeValue[i]
														}));
											}
											if (returnValue != null
													&& returnValue.length > 0) {
												try {
													productNameIdCombo
															.setValue(returnValue[0].UnitKey.UnitNumber);
													productNameIdCombo
															.fireChange(batchNumberText
																	.getValue());
												} catch (e) {
													console.log("from", e);
												}

											}

										},error : function(response) 
											        {
													console.log("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														sap.m.MessageToast.show(JSON.stringify(response.responseText));
													else
														sap.m.MessageToast.show("Invalid Service Name");
												
									           }
									          });
								
									function removingDuplicates(arr)
									{
										var tmp = [];
										for (var i = 0; i < arr.length; i++) {
											if (tmp.indexOf(arr[i]) == -1) {
												tmp.push(arr[i]);
											}
										}
										return tmp;							
									}
						productNameIdCombo.attachSelectionChange(function(oEvent)
														{
							var productCombo = productNameIdCombo.getValue().split("__");
							var onChangeLoad = {};
							onChangeLoad.EntityName = "RuntimeUnitStatus";
							onChangeLoad.Match = {
								Status : "UNIT_FINISHED",
								UnitKey : {
									PartKey : {
										PartName : productCombo[0],
										PartRevision : productCombo[1]
									}
								}
							};
							onChangeLoad.Projection = {
								UnitKey : {
									UnitNumber : true,
									PartKey : {
										UOM : true
									}
								},
								QtyCreated : true
							};
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(onChangeLoad),
										dataType : "json",
										success : function(returnValue) {

											var receivingbatchTemplate = new sap.ui.core.ListItem(
													{
														text : "{receivingbatchFromPath>UnitKey/UnitNumber}"
													});
											var batchItemModel = new sap.ui.model.json.JSONModel();
											batchItemModel
													.setData({
														batchItemPathRows : returnValue
													});
											sap.ui
													.getCore()
													.setModel(
															batchItemModel,
															"receivingbatchFromPath");
											batchNumberText
													.bindItems(
															"receivingbatchFromPath>/batchItemPathRows",
															receivingbatchTemplate);
											if (returnValue.length > 0) {
												try {
													plannedQtyText
															.setValue(returnValue[0].QtyCreated);
													pricePerLabel
															.setText("Price Per("
																	+ returnValue[0].UnitKey.PartKey.UOM
																	+ "):");
													batchNumberText
															.setValue(returnValue[0].UnitKey.UnitNumber);
													// batchNumberText.fireChange(batchNumberText.getValue());
												} catch (e) {
													console.log("from",
															e);
												}
											}

										},error : function(response) 
															        {
																	console.log("Request Failed==>",response);
																	if (response.responseText.indexOf('<html>') == -1)
																		sap.m.MessageToast.show(JSON.stringify(response.responseText));
																	else
																		sap.m.MessageToast.show("Invalid Service Name");							
													           }
											        });
														});
								}
								batchNumberText
								.attachSelectionChange(function() {
									var productCombo = productNameIdCombo
											.getValue().split("__");

									var onChangeLoad = {};
									onChangeLoad.EntityName = "RuntimeUnitStatus";
									onChangeLoad.Match = {
										Status : "UNIT_FINISHED",
										UnitKey : {
											PartKey : {
												PartName : productCombo[0],
												PartRevision : productCombo[1]
											},
											UnitNumber: batchNumberText.getValue()
									       
										}
									};
									/*onChangeLoad.Condition = [ {
										ColumnName : "UnitKey.UnitNumber",
										Value : batchNumberText.getValue()
									} ];*/
									onChangeLoad.Projection = {
										UnitKey : {
											PartKey : {
												UOM : true
											}
										},
										QtyCreated : true
									};
									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
												contentType : "application/json",
												data : JSON
														.stringify(onChangeLoad),
												dataType : "json",
												success : function(returnValue) {
													plannedQtyText
															.setValue(returnValue[0].QtyCreated);
													pricePerLabel.setText("Price Per("+ returnValue[0].UnitKey.PartKey.UOM+ "):");

												},
												error : function(response) 
										        {
												console.log("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													sap.m.MessageToast.show(JSON.stringify(response.responseText));
												else
													sap.m.MessageToast.show("Invalid Service Name");							
								           }
											});

								});

								
								
								
								function onitDataLoad()
								{
									var finsihedweighingModel = new sap.ui.model.json.JSONModel();
									var equiLoad = {};											
									 equiLoad.EntityName  = "FinishedGoodStore";
									 equiLoad.Projection  = FINISHED_PROJECTION;
									 $.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(equiLoad),dataType : "json",
											success : function(equip)
											{ 	
												
												finsihedweighingModel.setData({contextRows: equip});
												finishedTable.setModel(finsihedweighingModel);
												finishedTable.bindAggregation("items", { path: "/contextRows", template : FinishedTemplate});
																						
												
									        },error : function(response) 
									        {
											console.log("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										
							           }
							});
								}
								
								finishedTable.attachSelectionChange(function(oEvent) {
									 var oSelectedItem = oEvent.getParameter("listItem");
									 var  MergedWithParent = oSelectedItem.getBindingContext().getProperty("ProductStatus");
                        			 if(MergedWithParent=="APPROVED")
										 {
										  approve.setEnabled(true);								 
										  finishedGoodKey        	   =  oSelectedItem.getBindingContext().getProperty("FinishedGoodKey");
										  console.log("finishedGoodKey",finishedGoodKey);
										 // mergeLotButton.setEnabled(true);
										  
										  
										 }
									 else if(MergedWithParent=="AUTHORIZED")
										 {
										   approve.setEnabled(false);
										   deliver.setEnabled(true);	
										   finishedGoodKey =  oSelectedItem.getBindingContext().getProperty("FinishedGoodKey");
										   approvedQty =  oSelectedItem.getBindingContext().getProperty("ApprovedQuantity");	
										  				 
										 }else{
											 approve.setEnabled(false);
											 deliver.setEnabled(false);	
											 finishedGoodKey =  null;
										 }
									 
								 });
								
								 esignBox = new sap.m.VBox({
										items : [ eSignUserText = new sap.m.Text({
											text : "User Name"
										}), eSignUserID = new sap.m.Input("esign", {
											placeholder : "Enter User Name...",
											width : "250px"
										}), eSignUserPasswordText = new sap.m.Text({
											text : "Password"
										}), eSignUserPassword = new sap.m.Input("esignPassword", {
											placeholder : "Enter Password...",
											type : "Password",
											width : "250px"
										}),authorize_eSignButtion = new sap.ui.commons.Button({
											style : sap.ui.commons.ButtonStyle.Accept,
											text : "Sign In"
										})],
										justifyContent : sap.m.FlexJustifyContent.Start,
										alignItems : sap.m.FlexAlignItems.Center
									});

								 Deliver_esignBox = new sap.m.VBox({
										items : [ eSignUserText = new sap.m.Text({
											text : "User Name"
										}), eSignUserInput = new sap.m.Input("Esign", {
											placeholder : "Enter User Name...",
											width : "250px"
										}), eSignUserPasswordText = new sap.m.Text({
											text : "Password"
										}), eSignUserPasswordInput = new sap.m.Input("Password", {
											placeholder : "Enter Password...",
											type : "Password",
											width : "250px"
										}),Deliver_eSignButtion = new sap.ui.commons.Button({
											style : sap.ui.commons.ButtonStyle.Accept,
											text : "Sign In"
										})],
										justifyContent : sap.m.FlexJustifyContent.Start,
										alignItems : sap.m.FlexAlignItems.Center
									});
								 Deliver_QtyBox = new sap.m.VBox({
										items : [ approveText = new sap.m.Text({
											text : "Approved Qty:"
										}), approveInput = new sap.m.Input({
											width : "250px"
										}), weighedQtyText = new sap.m.Text({
											text : "Weighed Qty"
										}), weighedQtyInput = new sap.m.Input({
											width : "250px"
										}),Deliver = new sap.ui.commons.Button({
											style : sap.ui.commons.ButtonStyle.Accept,
											text : "Deliver",
											press :Delivered
										})],
										justifyContent : sap.m.FlexJustifyContent.Start,
										alignItems : sap.m.FlexAlignItems.Center
									});
								 
																 
								 esignDialog = new sap.m.Dialog({
										beginButton : new sap.m.Button({
											text : "Close",
											press : function() {
												//esignBox.removeItem(authorize_eSignButtion);
												esignDialog.close();
											}
										})
									});
								 
								 DeliveresignDialog = new sap.m.Dialog({
										beginButton : new sap.m.Button({
											text : "Close",
											press : function() {
												//esignBox.removeItem(authorize_eSignButtion);
												DeliveresignDialog.close();
											}
										})
									});
									
								
								
										//	addESignatureContents();

											authorize_eSignButtion.attachPress(function() {
												var eSignData = {};
												var userid = eSignUserID.getValue();
												var password = eSignUserPassword
												.getValue();
												console.log("userid",userid);
												if (userid == '') {
													alert('Invalid User.');

												} else {
													if (password == '') {
														alert('Invalid Password.');
													} else {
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
																		
																		    var createJSONData = {};
																		    var data = {};
																		    data.finishedGoodKey = finishedGoodKey;
																			data.Status = "AUTHORIZED";
																			 data.authorizedBy = userid;
																			data.contentValue = "UPDATE";
																		
																			createJSONData.JSONEntityData = data;
																			$
																					.ajax({
																						type : "POST",
																						url : "/AtachiNGIMES/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
																						contentType : "application/json",
																						data : JSON.stringify(createJSONData),
																						dataType : "json",
																						success : function(response) {
																							console.log("Result==>",response);																		
																							sap.m.MessageToast.show(response);														
																						 	onitDataLoad();
																							approve.setEnabled(false);
																						},
																						error : function(response) {
																							console.log("Request Failed==>",response);
																							if (response.responseText.indexOf('<html>') == -1)
																								sap.m.MessageToast.show(JSON.stringify(response.responseText));
																							else
																								sap.m.MessageToast.show("Invalid Service Name");
																						},

																					});

																		
																		
																		
																		
																		
																		esignDialog.close();
																		//unitBox.removeItem(authorize_eSignButtion);
																		//startUnit();
																	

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
													}

												}
											});
		
								function addApproval()
								{
								       
									addESignatureContents();
								
								}
								
								function deliver()
								{
								       
									DeliverESignature();
								
								}
								
								Deliver_eSignButtion.attachPress(function() {
								var eSignData = {};
								var userid = eSignUserInput
								.getValue();
								esignUserId = userid;
								var password = eSignUserPasswordInput
								.getValue();

								if (userid == '') {
									alert('Invalid User.');

								} else {
									if (password == '') {
										alert('Invalid Password.');
									} else {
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
														DeliveresignDialog.removeAllContent();
														DeliveresignDialog.setTitle("Deliver");
														 weighedQtyInput.setValue("");
														DeliveresignDialog.addContent(Deliver_QtyBox);
														approveInput.setValue(approvedQty);
														approveInput.setEnabled(false);
														console.log("approvedQty",approvedQty);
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
									}

								}
							
								});
								function validationField(){
									var weihedQtyError=weighedQtyInput.getValue();
									var actualQty=parseFloat(approveInput.getValue());
									 if (!weihedQtyError
												.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
										 weighedQtyInput.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Enter float OR integer value.");
											return false;
										}
									 if(weighedQtyInput.getValue()==0){
										 
										 sap.m.MessageToast.show("weighedQty should not be zero !."); 
										 
										 return false;
									 }
									 if(parseFloat(weighedQtyInput.getValue())>actualQty){
										 
										 sap.m.MessageToast.show("Less or Equal to Approved Quantity !"); 
										 return false;
									 }
									 
									 weighedQtyInput.setValueState(sap.ui.core.ValueState.None);
									 return true;
									
								}
								
								function Delivered(){
									if(validationField()){
							
									
										var createJSONData = {};
										var data = {};
										data.finishedGoodKey = finishedGoodKey;
										data.Status = "AUTHORIZED";
										// data.authorizedBy = userid;
										data.contentValue = "FINALUPDATE";
										data.weighedQty = parseFloat(weighedQtyInput
												.getValue());
										createJSONData.JSONEntityData = data;
									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
												contentType : "application/json",
												data : JSON.stringify(createJSONData),
												dataType : "json",
												success : function(response) {
													console.log("Result==>",response);																		
													sap.m.MessageToast.show(response);														
												 	onitDataLoad();
												 	deliver.setEnabled(false);
												},
												error : function(response) {
													console.log("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														sap.m.MessageToast.show(JSON.stringify(response.responseText));
													else
														sap.m.MessageToast.show("Invalid Service Name");
												},

											});
		
									DeliveresignDialog.close();
							
								}}
								
								
								
								function addESignatureContents(){
									esignDialog.setTitle("Electronic Signature Required");
									esignDialog.removeAllContent();
									esignDialog.addContent(esignBox);
									esignDialog.open();
								}
								function DeliverESignature(){
									DeliveresignDialog.setTitle("Electronic Signature Required");
									DeliveresignDialog.removeAllContent();
									DeliveresignDialog.addContent(Deliver_esignBox);
									DeliveresignDialog.open();
								}
								
								function addweight()
								{		
									    if(InputField())
										{
									    	var weighingData 	= {};
						                 	var createJSONData	= {};
						                 	weighingData.ContextId           =  CONTEXT_OBJECT.EmployeeName;  
						                 	weighingData.batchNo             =  batchNumberText.getValue();
						                 	weighingData.customerName        =  customerNameCombo.getValue();                 	
						                 	weighingData.customerOrderNumber =  customerOrderNumberCombo.getValue(); 
						                 	weighingData.customerOrderDate   =  customerOrderDateText.getValue();
						                 	weighingData.Quantity            =  plannedQtyText.getValue();
						                 	weighingData.deliveryDate        =  deliveryDateText.getValue();
						                 	weighingData.price               =  pricePerText.getValue();
						                 	weighingData.shippingRemarks     =  shippingRemarksText.getValue();   
						                 	weighingData.shippingInformation =  shippingInformationText.getValue();  
						                 	weighingData.partNumber          =  productNameIdCombo.getValue();  
						                 	weighingData.contentValue        =  "NEW";
						             		createJSONData.JSONEntityData    =  weighingData;						             		
						             		$.ajax({
						             		type : "POST",
						             		url : "/AtachiNGIMES/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
						             		contentType : "application/json",
						             		data : JSON.stringify(createJSONData),
						             		dataType : "json",
						             		success : function(data) 
						             		{
						             			sap.m.MessageToast.show(data);
						             			onitDataLoad();
						             		},
						             		error : function(response) 
						             		{
						             			console.log("Request Failed==>",response);
						             			if (response.responseText.indexOf('<html>') == -1)
						             				sap.m.MessageToast.show(JSON.stringify(response.responseText));
						             			else
						             				sap.m.MessageToast.show("Invalid Service Name");
						             		},
										});
										}
									   
								}
								function InputField()
								{	
									
									var priceError =pricePerText.getValue();
									
		  							 var customerDate= customerOrderDateText.getValue().substring(0,10);
		                            var deliveryDate= deliveryDateText.getValue().substring(0,10);

	                      
									
									
									if(productNameIdCombo.getValue()=='' || productNameIdCombo.getValue()==null)
									 {
										 sap.m.MessageToast.show("Select Product Name.");
										 	return false;
									 }							
									else if(batchNumberText.getValue()=='' || batchNumberText.getValue()==null)
									 {
										 sap.m.MessageToast.show("Enter Batch No.");
										 	return false;
									 }
									 else if(plannedQtyText.getValue()=='' || plannedQtyText.getValue()==null)
									 {
										 sap.m.MessageToast.show("Enter Product Quantity");
									 	return false;
									 }
									 else if(pricePerText.getValue()=='' || pricePerText.getValue()==null)
									 {
										 sap.m.MessageToast.show("Enter Price.");
										 	return false;
									 }
									 else if(customerNameCombo.getValue()=='' || customerNameCombo.getValue()==null)
									 {
										 sap.m.MessageToast.show("Select Customer Name.");
										 	return false;
									 }
									 else if(customerOrderNumberCombo.getValue()=='' || customerOrderNumberCombo.getValue()==null)
									 {
										 sap.m.MessageToast.show("Enter Customer Order Number.");
										 	return false;
									 }
									else if(customerOrderDateText.getValue()=='' || customerOrderDateText.getValue()==null)
									 {
										 sap.m.MessageToast.show("Select Customer Order Date.");
										 	return false;
									 }
									 else if(deliveryDateText.getValue()=='' || deliveryDateText.getValue()==null)
									 {
										 sap.m.MessageToast.show("Enter Delivery Date.");
										 	return false;
									 }
									 else if(shippingRemarksText.getValue()==null || shippingRemarksText.getValue()=='')
									 {
										 sap.m.MessageToast.show("Enter Shipping Remarks");
										 	return false;
									 } else if(shippingInformationText.getValue()==null || shippingInformationText.getValue()=='')
									 {
										 sap.m.MessageToast.show("Enter Shipping Information.");
										 	return false;
									 }
									 if (!priceError
												.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
										 pricePerText.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Enter float OR integer value.");
											return false;
										}
									 
									 if(priceError==0){
										 
											sap.m.MessageToast.show("Price field should not be zero !");
											 pricePerText.setValueState(sap.ui.core.ValueState.Error);
											return false;
									 }
									 	
							var priceLengthCheck=[];
							priceLengthCheck=pricePerText.getValue().split(".");
							
						 if (priceLengthCheck[0].length>7) {
							sap.m.MessageToast.show("Price Per field enter the limited length eg:1234567.123 !");
								return false;
							}
						 if (priceLengthCheck[1]!=undefined) {
						 if (priceLengthCheck[1].length>3) {
								sap.m.MessageToast.show("Price Per field enter the limited length eg:1234567.123 !");
								return false;
							}}
							
							  if(deliveryDate  < customerDate )
		                   	{
			                 sap.m.MessageToast.show("Invalid CustomerOrder Date & Delivery Date");
				                return false;
		                    	}
									 
										 return true;
									
								}
								
								
								
								return vbox;

							}
						  
					}
					

				});
