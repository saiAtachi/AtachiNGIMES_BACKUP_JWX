
sap.ui
		.jsview(
				"app.view.OEEMobile",
				{
					getControllerName : function() {
						return "app.view.OEEMobile";
					},
					
					createContent : function(oController) {
						
						/* Initialising local variables */
						/* Creating Create MTS Unit Page */
						var rPage = new sap.m.Page({
							
							 title:"OEE ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
							showNavButton : true,
							navButtonTap : function() {
								 if(saveLaunchPad!="" ){
										app.to("launchPad");
									}
									else{
									app.to("screenSelection");
									}
							},
							content : [new sap.m.PullToRefresh({
								 refresh: function(){
									// pullToRefresh.setDescription("Loaded");
									 refreshControl();
										//   pullToRefresh.hide();
								
								
									  }
								    }),getControls()]
						}).addStyleClass("BackgroundStyle");

						return rPage; 

					
						/* Initialising Page Controls */
						function getControls() {

							//var selectPartCombo = null;
							var equipmentNameCombo = null;
							

							var equipmenytMaintenanceLabel = null;
							var EquipmentTimeText = null;
							var downTimeLabel = null;
							var downTF = null;
							var ProductionSpeedLabel = null;
							var ProductionSpeedTF = null;
							var GoodsCountLabel = null;
							var GoodsCountTF = null;
							var ActualGoodsLabel = null;
							var ActualGoodsTF = null;
							var RejectedGoodsLable = null;
							var RejectedGoodsTF = null;
							var showhtml = null;
							
							var ValidationRegex = {
									ATA_202_NUMERIC:/^\d+$/,
							}
							var ValidationMessages= {
									ATA_009_NUMERIC:'This field must be Numeric value', 
							}
							
							 /*var showhtml = new sap.m.IBarHTMLTag.Div;
							 var  performancehtml = new sap.m.IBarHTMLTag.Div;
							 var Qualityhtml = new sap.m.IBarHTMLTag.Div;
							 var OEEhtml = new sap.m.IBarHTMLTag.Div;*/
							 //var showhtml = new sap.ui.core.HTML();
							 var performancehtml = null;
							 var Qualityhtml = null;
							 var OEEhtml = null;

							var goButton = null;
	
							var vbox = new sap.m.VBox(
									{
										items : [
											
										     	equipmenytNameLabel = new sap.m.Text({
													text : "Select Equipment Name"
												}).addStyleClass("label1"),

												equipmentNameCombo = new sap.m.Select({
													placeholder : "Select Equipment Name",
													width : "250px",
													change: function(){
														refresh();
														equipmentTime();
													}
													
												}),
												equipmenytMaintenanceLabel = new sap.m.Text({
													text : "EquipmentMaintenanceTime"
												}).addStyleClass("label1"),

												
											
												EquipmentTimeText = new sap.m.Input({
													width : '250px',
													enabled : false,
												}),
												downTimeLabel = new sap.m.Text({
													text : "Down Time"
												}).addStyleClass("label1"),
												downTF = new sap.m.Input({
													width : '250px',
													enabled : true
												}),

												ProductionSpeedLabel = new sap.m.Text({
													text : "ProductionSpeed In Minute: "
												}).addStyleClass("label1"),
												ProductionSpeedTF = new sap.m.Input({
													width : '250px',
													enabled : true,
													change : function(){
														
														 var MaintenanceTime  = EquipmentTimeText.getValue();
														 var downTime	=	downTF.getValue();
														 if(downTime == ''|| downTime == null)
														 {
															 sap.m.MessageToast.show("Please Enter Production Speed ");
															 return false;
														 }
														 else if(!downTime.match(ValidationRegex.ATA_202_NUMERIC))
														 {
															 downTF.setValueState(sap.ui.core.ValueState.Error);
															 sap.m.MessageToast.show(ValidationMessages.ATA_009_NUMERIC);
															 return false;
														 }
														 var RunTime = parseInt(MaintenanceTime)-parseInt(downTime);
														 var Production = ProductionSpeedTF.getValue();
														 if(Production == ''|| Production == null)
														 {
															 sap.m.MessageToast.show("Please Enter Production Speed ");
															 return false;
														 }
														 else if(!Production.match(ValidationRegex.ATA_202_NUMERIC))
														 {
															 ProductionSpeedTF.setValueState(sap.ui.core.ValueState.Error);
															 sap.m.MessageToast.show(ValidationMessages.ATA_009_NUMERIC);
															 return false;
														 }
														 else if(parseInt(downTF.getValue()) >  parseInt(EquipmentTimeText.getValue())) {
															    downTF.setValueState(sap.ui.core.ValueState.Error);
														    	sap.m.MessageToast.show("Please Enter DownTime is less than MaintenanceTime ");
																return false
														    	
														 }
														 var Performance = RunTime*parseInt(Production);
														 console.log("Performance live ::"+Performance);
														 GoodsCountTF.setValue(Performance)
														 
														//sap.ui.getCore().getControl("TextView").setText(oEvent.getParameter("liveValue"));
													}
													
												}),
												GoodsCountLabel = new sap.m.Text({
													text : "GoodsCount"
												}).addStyleClass("label1"),
												GoodsCountTF = new sap.m.Input({
													width : '250px',
													enabled : false
												}),

												ActualGoodsLabel = new sap.m.Text({
													text : "ActualGoods"
												}).addStyleClass("label1"),
												ActualGoodsTF = new sap.m.Input({
													width : '250px',
													enabled : true
												}),
												
												RejectedGoodsLable =  new sap.m.Text({
														text : "RejectedGoods "
													}).addStyleClass("label1"),
							        		    
												RejectedGoodsTF = new sap.m.Input({
													width : '250px',
													enabled : true
												}),
												
												
												
												goButton = new sap.m.Button({
													text : 'OEE',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen
													press : performAction
												}).addStyleClass("buttonStyle"),
												
												showhtml = new sap.ui.core.HTML().addStyleClass("label1"),
												performancehtml = new sap.ui.core.HTML().addStyleClass("label1"),
												Qualityhtml = new sap.ui.core.HTML().addStyleClass("label1"),
												OEEhtml = new sap.ui.core.HTML().addStyleClass("label1"),

												
												 
												
						                             scroll = new sap.m.ScrollContainer({
					      				 				  
						                            	 width : screen.width+"px",
						                                 horizontal : true,
						                                 vertical : true,
						                                 		                            	 
					      				 					  
					      				 					}),
					      				 					//scroll.addContent(woApprovalHistoryTable),
					      				 					//scroll.addContent(workOrderTable),  
					      				 						      					      	
					      				 			
					      				 					 
										         ],
									
									
										justifyContent : sap.m.FlexJustifyContent.Start,
										alignItems : sap.m.FlexAlignItems.Center
									});
							function refresh() {
								EquipmentTimeText.setValue("");
								GoodsCountTF.setValue("");
								ActualGoodsTF.setValue("");
								ActualGoodsTF.setValueState(sap.ui.core.ValueState.None);
								downTF.setValue("");
								downTF.setValueState(sap.ui.core.ValueState.None);
								RejectedGoodsTF.setValue("");
								RejectedGoodsTF.setValueState(sap.ui.core.ValueState.None);
								ProductionSpeedTF.setValue("");
								ProductionSpeedTF.setValueState(sap.ui.core.ValueState.None);
								showhtml.setContent("");
								performancehtml.setContent("");
								Qualityhtml.setContent("");
								OEEhtml.setContent("");
								
								
							}
							function performAction() {
									 if(validation()) {
									 
									 var MaintenanceTime  = EquipmentTimeText.getValue();
									 console.log("MaintenanceTime "+MaintenanceTime);
									 var downTime	=	downTF.getValue();
									 console.log("downTime "+downTime);
									 var RunTime = parseInt(MaintenanceTime)-parseInt(downTime);
									 var Availabilitynumber	=	RunTime/parseInt(MaintenanceTime);
									 var Availabilitynum	=	Availabilitynumber*100;
									// var Availability	=	60;
									 console.log("RunTime :: "+RunTime);
									 var Availability =  Availabilitynum.toFixed(2);
									 console.log("Availability :: "+Availability);
									 
									 

								        showhtml
										.setContent('<div>'
			                                    + '<object width="250px" height="240px" type="text/html" data="Availabilitymobile.html?Availability='+Availability+'">'
			                                    + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
			                                    + '</object>' + '</div>'
			                             );
								        
								        
									 var Performance = RunTime*parseInt(ProductionSpeedTF.getValue());
									 console.log("Performance ::"+Performance);
									 GoodsCountTF.setValue(Performance)
									 var ActualGoods = parseInt(ActualGoodsTF.getValue());
									 var perfomancecountnumber	=	ActualGoods/Performance;
									 var perfomancecountnum	=	perfomancecountnumber*100;
									 var perfomancecount    =   perfomancecountnum.toFixed(2);
									 console.log("perfomancecount"+perfomancecount);
									 
									 performancehtml
										.setContent('<div>'
			                                    + '<object width="250px" height="240px" type="text/html" data="Performancemobile.html?Performance='+perfomancecount+'">'
			                                    + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
			                                    + '</object>' + '</div>'
			                             );
									 var Rejected = parseInt(RejectedGoodsTF.getValue());
									 var GoodProduct	=	ActualGoods-Rejected;
									 var QualityCountnumber	=	GoodProduct/ActualGoods;
									 var QualityCountnum	=	QualityCountnumber*100;
									 var QualityCount		=	QualityCountnum.toFixed(2);
									 Qualityhtml
										.setContent('<div>'
			                                    + '<object width="250px" height="240px" type="text/html" data="Qualitymobile.html?Quality='+QualityCount+'">'
			                                    + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
			                                    + '</object>' + '</div>'
			                             );
									 
									 var OEENumber = (Availabilitynumber*perfomancecountnumber*QualityCountnumber)*100;
									 var OEE = OEENumber.toFixed(2);
									 
									 OEEhtml
										.setContent('<div>'
			                                    + '<object width="250px" height="240px" type="text/html" data="OEEmobile.html?OEE='+OEE+'">'
			                                    + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
			                                    + '</object>' + '</div>'
			                             );
									 
									 }
									 
								 }
							//}
				
						
							loadEquipments();
							
							
							var cancelScreen = new sap.m.Button({
								text : "Back",
								//press : addMainComponents,
								//press : addComponents,
								type : sap.m.ButtonType.Accept
							}).addStyleClass("buttonStyle");
							var headTitle = new sap.m.Text()
									.addStyleClass("label1");
						
							//serAllowedCB.setSelected(true);
						

							function equipmentTime() {
								
								 var EquipmentName = equipmentNameCombo.getSelectedItem().getText();
								 console.log("EquipmentName"+EquipmentName)
								 
		                      	var viewData = {};
		                      
									viewData.EntityName = "EquipmentMaintenanceLog";
									viewData.Condition =  [{ColumnName : "EquipmentObj",Value :EquipmentName}]//{ColumnName : "AttributeValues",Value : "%"+partIdCombo.getValue()+"%",ConType:"like"}]
									viewData.OrderBy = [ {
										ColumnName : "EquipmentLogId",
										Desc : true
									} ];
									viewData.Projection = {Duration:true};

									$.ajax({type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
												contentType : "application/json",
												data : JSON.stringify(viewData),
												async:false,
												dataType : "json",
												
												beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(dataval) 
												{
													if(dataval.length>0) { 
													   console.log("......")
														var Duration = dataval[0].Duration.split("M")[0];
													   console.log("Duration"+Duration);
													   var DurationTime = Duration.split("H:")[0];
													   var HoursToMinutes = DurationTime*60;
													   
													   //parseInt 
													  // var DurationMinutes = 700+02;
													   console.log("HoursToMinutes :: "+HoursToMinutes);
													   var minute       =  Duration.split("H:")[1];
													   var DurationMinutes = parseInt(HoursToMinutes)+parseInt(minute);
													   console.log("DurationTime ::"+DurationTime+"minute ::"+minute);
													   if(Duration != null || Duration != "")	{
														   console.log("Duration"+Duration); 
														   
														   EquipmentTimeText.setValue(DurationMinutes);
													   }
													   else {
														  // mbox("INFO", "Equipment","Selecyted Equipment "+EquipmentName+"Maintaince Time Is Null")
														   
														   sap.m.MessageToast.show("INFO", "Equipment","Selected Equipment "+EquipmentName+"Maintaince Time Is Null");
															//return false;	
																	  
													   }
													}
													   else {
														  // sap.m.MessageToast.show("INFO","Selecyted Equipment "+EquipmentName+" Maintaince Time Is Null");
														   sap.m.MessageToast.show("Selecyted Equipment "+EquipmentName+" Maintaince Time Is Null");
														   EquipmentTimeText.setValue("");
														   return false;
														   
													   }

												},
												error : function(response) 
												{
													console.log("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														ServerResponse.setText(JSON.stringify(response.responseText));
													else
														ServerResponse.setText("Invalid Service Name");
												},

											});
									
									
									//return flag;
							}
							
							

							function addMainComponents() {
								vbox.removeAllItems();
								vbox.addItem(equipmenytNameLabel);
								vbox.addItem(equipmentNameCombo);
								vbox.addItem(EquipmentTimeText);
								
								vbox.addItem(equipmenytMaintenanceLabel);
								vbox.addItem(showhtml)
								vbox.addItem(performancehtml);
								vbox.addItem(Qualityhtml);
								vbox.addItem(OEEhtml);
								/*vbox.addItem(ProductionSpeedTF);
								vbox.addItem(GoodsCountLabel);
								vbox.addItem(GoodsCountTF);
								vbox.addItem(ActualGoodsLabel);
								vbox.addItem(ActualGoodsTF);
								vbox.addItem(RejectedGoodsLable);
								vbox.addItem(serAllowedCB);
								vbox.addItem(lotQuantityLabel);
								vbox.addItem(RejectedGoodsTF);
								vbox.addItem(actionLabel);
								vbox.addItem(selectActionCombo);
								
								//vbox.addItem(workOrderTable);*/
								vbox.addItem(goButton);
								
							}
							
							function validation()	{
								 if(equipmentNameCombo.getSelectedItem().getText() == ''
										||equipmentNameCombo.getSelectedItem().getText() == null ){
										sap.m.MessageToast.show("Please Select EquipmentName ");
									 //mbox("ERROR", "Batch No","Please Select the Batch No");
									 return false;
								 }
								 else if(EquipmentTimeText.getValue() == ''
										|| EquipmentTimeText .getValue() == null)
								 {
									 sap.m.MessageToast.show("Equipment Maintenance Time Should not be empty ! ");
									 return false;
								 }else if(downTF.getValue() == ''
										|| downTF .getValue() == null)
								 {
									 sap.m.MessageToast.show("Please Enter DownTime ! ");
									 return false;
								 }
								 else if(!(downTF.getValue()).match(ValidationRegex.ATA_202_NUMERIC))	
								 {
									 downTF.setValueState(sap.ui.core.ValueState.Error);
									 sap.m.MessageToast.show(ValidationMessages.ATA_009_NUMERIC);
									 return false;
								 }
								 else if(ProductionSpeedTF.getValue() == ''
										|| ProductionSpeedTF .getValue() == null)
								 {
									 
									 sap.m.MessageToast.show("Please Enter Production Speed ");
									 return false;
								 }
								 else if(!(ProductionSpeedTF.getValue()).match(ValidationRegex.ATA_202_NUMERIC))	
								 {
									 ProductionSpeedTF.setValueState(sap.ui.core.ValueState.Error);
									 sap.m.MessageToast.show(ValidationMessages.ATA_009_NUMERIC);
									 return false;
								 }
								 else if(GoodsCountTF.getValue() == ''
										|| GoodsCountTF .getValue() == null )
								 {
										
										sap.m.MessageToast.show("Please Enter GoodCounts ");
										return false
									
								 }
						
							    else if (ActualGoodsTF.getValue() == ''
										|| ActualGoodsTF .getValue() == null)
								 {
									
										sap.m.MessageToast.show("Please Enter ActualGoods ");
										return false
								 }
							    else if(!(ActualGoodsTF.getValue()).match(ValidationRegex.ATA_202_NUMERIC))	
								 {
							    	ActualGoodsTF.setValueState(sap.ui.core.ValueState.Error);
									 sap.m.MessageToast.show(ValidationMessages.ATA_009_NUMERIC);
									 return false;
								 }
							    else if(parseInt(ActualGoodsTF.getValue()) >  parseInt(GoodsCountTF.getValue())) {
							    	ActualGoodsTF.setValueState(sap.ui.core.ValueState.Error);
							    	sap.m.MessageToast.show("Please Enter ActualGoods is less than GoodsCount");
									return false
							    	
							    }
								 else if(RejectedGoodsTF.getValue() == ''
										|| RejectedGoodsTF.getValue() == null)
								 {
									
									 sap.m.MessageToast.show("Please Enter Rejected Goods ");
									 return false;
								 }
								 else if(!(RejectedGoodsTF.getValue()).match(ValidationRegex.ATA_202_NUMERIC))	
								 {
									 RejectedGoodsTF.setValueState(sap.ui.core.ValueState.Error);
									 sap.m.MessageToast.show(ValidationMessages.ATA_009_NUMERIC);
									 return false;
								 }
								 else if(parseInt(RejectedGoodsTF.getValue()) >  parseInt(ActualGoodsTF.getValue())) {
									 RejectedGoodsTF.setValueState(sap.ui.core.ValueState.Error);	
									 sap.m.MessageToast.show("Please enter RejectedGoods is less than ActualGoods ");
									 return false 	
								 }
								else
									return true;
						}
	    
						function loadEquipments() {
								// Loading Parts
								var oAttributeMapData_euipment = {};
								oAttributeMapData_euipment.EntityName = "Equipment";
								oAttributeMapData_euipment.Condition = {};
								oAttributeMapData_euipment.Projection = {
										EquipmentName : true,
										EquipmentId : true,
									
								};
								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(oAttributeMapData_euipment),
											dataType : "json",
											success : function(data) {
												if (data != "") {
													euipmentData = data;
													for (var i = 0; i < data.length; i++) {
													
														equipmentNameCombo
																	.addItem(new sap.ui.core.ListItem(
																			{
																				text : data[i].EquipmentName
																						
																			}));
										

													}
													try {
														/*equipmentNameCombo
																.setSelectedItem(equipmentNameCombo
																		.getFirstItem());*/
														equipmentNameCombo
																.fireChange();
													} catch (e) {
													}
												} else {

												}
											}

										});
							}

					
							
					

							return vbox;

						}

					}

				});