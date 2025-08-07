ESignBox = new sap.m.VBox({
		items : [ eSignUserText = new sap.m.Text({
		text : "User Name"
	}), eSignUserInput = new sap.m.Input("", {
		placeholder : "Enter User Name...",
		width : "250px"
	}), eSignUserPasswordText = new sap.m.Text({
		text : "Password"
	}), eSignUserPasswordInput = new sap.m.Input("", {
		placeholder : "Enter Password...",
		type : "Password",
		width : "250px"
	})
	, eSignButton = new sap.m.Button({
		text : 'Authorize',
		width : '100px',
		 
	}).addStyleClass("buttonStyle")

	],
	justifyContent : sap.m.FlexJustifyContent.Start,
	alignItems : sap.m.FlexAlignItems.Center,
	//width : "500px"
});

var partMasterKey=null;
var materialUserModel = new sap.ui.model.json.JSONModel();
sap.ui
		.jsview(
				"app.view.materialMasterStorage",
				{
					getControllerName : function() {
						return "app.view.materialMasterStorage";
					},
					createContent : function(oController) {
						   var materialMaseterStoragePage = new sap.m.Page({
				     
				  	  title:"Material Master Storage ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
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
				   // createPartMaster 

				  return materialMaseterStoragePage;	
				  function getControls() {	
					   
					  var composedDate = new Date();
					  console.log("Date Checking",composedDate);
					    var a1=composedDate.getDate();
					    var a2=  composedDate.getMonth();
					    	a2+=1;
					   var  a3=composedDate.getFullYear();
					   var a4=  composedDate.getMonth();
					   console.log("Date Checking",a4);
					  var oData1 = {
						         minimumConstraint : a3+"-"+a2+"-"+a1,
						         maximumConstraint : a3+"-"+a2+"-"+a1,
						         displayDate : a3+"-"+a2+"-"+a1,
						         displayDate1 : a3+"-"+a2+"-"+a1,
						         displayDate2 : a3+"-"+a2+"-"+a1,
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
								
						     						 
					  
					  var manufacturedDateTF=null;
						var lossQtyFlag = false;
						var receivingQtyFlag = false;
						var batchNumberflag = false;
						var poNumberFlag = false;
						var actualQtyFlag = false;
						var vbox = new sap.m.VBox({
							items : [								  
									partNumberLabel = new sap.m.Text({text:"Part Number:"}).addStyleClass("label1"),
									partIdCombo	= new sap.m.Select({width:'260px',change:function(){
	 	                                editable: true,
		                               
		                                	console.log("Inside");
		                                    var selectedPartName = partIdCombo.getSelectedItem().getText().split("__");
		                                    console.log(selectedPartName);
		                                    var oAttributeMapData = {};
		                					oAttributeMapData.EntityName = "Part";
		                					oAttributeMapData.Condition =  [{ColumnName : "PartName",Value : selectedPartName[0]},{ColumnName : "PartRevision",Value : selectedPartName[1]}];
		                					oAttributeMapData.Projection = {
		                							UOM : true
		                					};
		                					$.ajax({type : "POST",url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
		        								contentType : "application/json",
		        								data : JSON.stringify(oAttributeMapData),
		        								dataType : "json",
		        								success : function(data) 
		        								{
		        									uomcombo.setValue(data[0].UOM);
		        							    },
												error : function(response) {
													console.log("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														console.log(JSON.stringify(response.responseText));
													else
														console.log("Invalid Service Name");
												},
		        			        	});
		                                
		                              }				
									}),
									poNumberLabel = new sap.m.Text({text:"PONumber:"}).addStyleClass("label1"),
									poNumbertxt	= new sap.m.Input({width:'260px',liveChange:function(){
										poNumberFlag=false;
										 var currentValue=this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
										 /*if(currentValue.length>ValidationLimits.ATA_130_PART_PART_NAME_MAX_LENGTH)
									    	   sap.m.MessageToast.show("ERROR","Part Description",ValidationMessages.ATA_0044_PART_DESC_MAX_ERROR);
										   else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									    	   sap.m.MessageToast.show("ERROR","Part Description",ValidationMessages.ATA_008_ALPHA_NUMERIC);
										   else*/ if(currentValue.charAt("0") == " ")
										   		sap.m.MessageToast.show("ERROR--PSerialNumber is Empty or Zero");
										   else
									    	   {
									       this.setValueState(sap.ui.core.ValueState.Success);
									       poNumberFlag=true;
									    	   }
									}
									}),
									receivingBatchNumberLabel = new sap.m.Text({text:"Receiving Batch Number:"}).addStyleClass("label1"),
									batchNumberTF	= new sap.m.Input({width:'260px'}),
									uomLabel  = new sap.m.Text({text:"UOM:"}).addStyleClass("label1"),
									uomcombo  = new sap.m.Input({enabled: false,width:'260px'}),	
									actualQuantityLabel = new sap.m.Text({text:"Actual Quantity:"}).addStyleClass("label1"),
									actualQuantityTF	= new sap.m.Input({width:'260px'}),
									
									receivingQuantityLabel = new sap.m.Text({text:"Receiving Quantity:"}).addStyleClass("label1"),
									receivingQuantityTF	= new sap.m.Input({width:'260px'}),
								
									lossDefectsLabel = new sap.m.Text({text:"Loss Reason:"}).addStyleClass("label1"),
									lossDefectscombo	= new sap.m.Select({width:'260px'}),
									lossQtyLabel = new sap.m.Text({text:"Loss Quantity:"}).addStyleClass("label1"),
									lossQtyTF	= new sap.m.Input({enabled: false,width:'260px'}),
									
									commentLabel = new sap.m.Text({text:"Comment"}).addStyleClass("label1"),
									commenttxt	= new sap.m.TextArea({enabled: false,width:'260px'}),									
                                  
									supplierNameLabel = new sap.m.Text({text:"Supplier Name:"}).addStyleClass("label1"),
									supplierNamecombo	= new sap.m.Select({width:'260px'
									}),
									transporterNameLabel = new sap.m.Text({text:"Transporter Name:"}).addStyleClass("label1"),
									transporterNamecombo	= new sap.m.Select({width:'260px'
									}),
									manufacturerNameLabel = new sap.m.Text({text:"Manufacturer Name:"}).addStyleClass("label1"),
									manufacturerNamecombo	= new sap.m.Select({width:'260px'
									}),
									manufacturedDateLabel= new sap.m.Text({text : "Manufactured Date:",}).addStyleClass("label1"),
									manufacturedDateTF = new sap.m.DatePicker({width:'260px',
								       
								        value: {
								            path:"/displayDate",
								            type: new sap.ui.model.type.Date({
								                pattern: "yyyy-MM-dd",
								                source: {
								                    pattern: "yyyy-MM-dd"
								                },
								                strictParsing: true
								              }, {
								                maximum: oModel.getProperty("/maximumConstraint"),
								                //minimum: oModel.getProperty("/minimumConstraint")
								              })
								        },
								        placeholder: "Select Date"
								      }),
									expiryDateLabel= new sap.m.Text({text : "Expiry Date:",}).addStyleClass("label1"),
									expiryDateTF = new sap.m.DatePicker({width:'260px',
								       
								        value: {
								            path:"/displayDate1",
								            type: new sap.ui.model.type.Date({
								                pattern: "yyyy-MM-dd",
								                source: {
								                    pattern: "yyyy-MM-dd"
								                },
								                strictParsing: true
								              }, {
								               // maximum: oModel.getProperty("/maximumConstraint"),
								                minimum: oModel.getProperty("/minimumConstraint")
								              })
								        },
								        placeholder: "Select Date"
								      }),
									recievedDateLabel= new sap.m.Text({text : "Recieved Date:",}).addStyleClass("label1"),
									recievedDateTF = new sap.m.DatePicker({width:'260px',
								       
								        value: {
								            path:"/displayDate2",
								            type: new sap.ui.model.type.Date({
								                pattern: "yyyy-MM-dd",
								                source: {
								                    pattern: "yyyy-MM-dd"
								                },
								                strictParsing: true
								              })
								        },
								        placeholder: "Select Date"
								      }),
									activityLabel = new sap.m.Text({text:"Activity:"}).addStyleClass("label1"),
									activitycombo	= new sap.m.Select({width:'260px'}),
									
									passButtonButton = new sap.m.Button({text: 'Submit', 
					                        type: sap.m.ButtonType.Accept
					                        ,press: createPartMaster
					                      }).addStyleClass("buttonStyle"), 
					              
					                 panel =   new sap.m.Panel({
					                           
					                   content: [
					                      materialMasterDataTable = new sap.m.Table({
						      				    growing : true,
						      				    growingThreshold: 5,
						      				    width : "1800px",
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
			      				 					scroll.addContent(materialMasterDataTable),
									],
							justifyContent : sap.m.FlexJustifyContent.Start,
							alignItems : sap.m.FlexAlignItems.Center
						});
						
						
						activitycombo.addItem(new sap.ui.core.ListItem({text : "Receiving Material"}));
						activitycombo.addItem(new sap.ui.core.ListItem({text : "Authorize Material"}));
						
						
						
						
						
						
						var oAttributeMapData = {};
						oAttributeMapData.EntityName = "ReasonCodes";
						oAttributeMapData.Projection = {
								ReasonCodesName : true,Category:true
						};
						$.ajax({	type : "POST",
									url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data : JSON.stringify(oAttributeMapData),
									dataType : "json",
									success : function(data) {
										lossDefectscombo
										.addItem(new sap.ui.core.ListItem(
												{
													text : "NA"
												}));
											for (var i = 0; i < data.length; i++) 
											{
												console.log(data[i].Category);
												if((data[i].Category=="MATERIAL RECEIVING"))
												{
													lossDefectscombo.addItem(new sap.ui.core.ListItem({text : data[i].ReasonCodesName}));
												}   
											}
											//lossDefectscombo.setValue("");
											
									},
									error : function(response) {
										console.log("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											console.log(JSON.stringify(response.responseText));
										else
											console.log("Invalid Service Name");
									},

								});
						
						
						////----Loss Reason Selection----////
						lossDefectscombo.attachChange(function() {

							var selectedReasonCode = lossDefectscombo.getSelectedItem().getText();
								
							if (selectedReasonCode == "NA") {
								lossQtyTF. setEnabled(false);
									lossQtyTF.setValue("");
									commenttxt.setValue("");
									commenttxt. setEnabled(false);
							} else {
							    var lossValue= parseFloat(actualQuantityTF.getValue())-parseFloat( receivingQuantityTF.getValue());
								lossQtyTF.setValue(lossValue);
								commenttxt. setEnabled(true);
							}
						});
						
						
						/////////////////----------- Load Supplier --------/////////////////////////
						var oAttributeMapData_Supplier = {};
						oAttributeMapData_Supplier.EntityName = "Supplier";
						oAttributeMapData_Supplier.Condition = {};

						oAttributeMapData_Supplier.Projection = {
							SupplierName : true,
							AddressType : true
						};
						$
								.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data : JSON
											.stringify(oAttributeMapData_Supplier),
									dataType : "json",
									success : function(data) {

										for (var i = 0; i < data.length; i++) {
											supplierNamecombo
													.addItem(new sap.ui.core.ListItem(
															{
																text : data[i].SupplierName
																		+ "__"
																		+ data[i].AddressType
															}));
										}
										supplierNamecombo.setValue("");
									},
									error : function(response) {
										console.log("Request Failed==>",
												response);
										if (response.responseText
												.indexOf('<html>') == -1)
											console.log(JSON.stringify(response.responseText));
										else
											console.log("Invalid Service Name");
									},

								});
		/////////////////----------- Load Transporter --------/////////////////////////
						var oAttributeMapData_Transporter = {};
						oAttributeMapData_Transporter.EntityName = "Transporter";
						oAttributeMapData_Transporter.Condition = {};

						oAttributeMapData_Transporter.Projection = {
							TransporterName : true,
							AddressType : true
						};
						$
								.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data : JSON
											.stringify(oAttributeMapData_Transporter),
									dataType : "json",
									success : function(data) {

										for (var i = 0; i < data.length; i++) {
											transporterNamecombo
													.addItem(new sap.ui.core.ListItem(
															{
																text : data[i].TransporterName
																		+ "__"
																		+ data[i].AddressType
															}));
										}
										transporterNamecombo.setValue("");
									}

								});
		/////////////////----------- Load Manufacturer --------/////////////////////////
						var oAttributeMapData_Manufacturer = {};
						oAttributeMapData_Manufacturer.EntityName = "Manufacturer";
						oAttributeMapData_Manufacturer.Condition = {};

						oAttributeMapData_Manufacturer.Projection = {
							ManufacturerName : true,
							AddressType : true
						};
						$
								.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data : JSON
											.stringify(oAttributeMapData_Manufacturer),
									dataType : "json",
									success : function(data) {

										for (var i = 0; i < data.length; i++) {
											manufacturerNamecombo
													.addItem(new sap.ui.core.ListItem(
															{
																text : data[i].ManufacturerName
																		+ "__"
																		+ data[i].AddressType
															}));
										}
										manufacturerNamecombo.setValue("");
									}

								});

						  loadMaterialMaster();
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "PONumber"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      })); 
						      
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "BatchNumber"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "PartNumber"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						 
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "PartRevision"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      }));
						      
						materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "QCStatus"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "40%",
							      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "UOM"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ActualQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "90%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ReceivedQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "90%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ApprovedQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "90%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "RejectedQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "90%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "LossQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "LossReason"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Comment"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "SupplierName"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "TransporterName"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "80%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ManufacturerName"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "90%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ManufacturedDate"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "90%",
						      })); 	
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "RecievedDate"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ExpiryDate"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      materialMasterStorageTemplate = new sap.m.ColumnListItem({
						    		type : "Navigation",
						    		unread : false,
						    		vAlign : "Middle",
						    		cells : [
						    		         new sap.m.Text({
						    		        	 text : "{PONumber}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{BatchNumber}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{PartNumber}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{PartRevision}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{QCStatus}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{UOM}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{ActualQuantity}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{ReceivedQuantity}",
						    		        	 wrapping : false
						    		         }),new sap.m.Text({
						    		        	 text: "{ApprovedQuantity}",
						    		        	 wrapping : false
						    		         }),
						    		        new sap.m.Text({
						    		        	 text: "{RejectedQuantity}",
						    		        	 wrapping : false
						    		         }),
						    		        new sap.m.Text({
						    		        	 text: "{LossQuantity}",
						    		        	 wrapping : false
						    		         }),   
						    		         new sap.m.Text({
						    		        	 text: "{LossReason}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{Comment}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{SupplierName}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{TransporterName}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{ManufacturerName}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{ManufacturedDate}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{RecievedDate}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{ExpiryDate}",
						    		        	 wrapping : false
						    		         })
						    		         ]
						    	});
						     
						      
						      var oAttributeMapData_part = {};
								oAttributeMapData_part.EntityName = "Part";
								oAttributeMapData_part.Condition =  [{ColumnName : "PartType",Value : "COMPONENT" ,ConType:"or"},{ColumnName : "PartType",Value : "SEMI-FINISHED",ConType:"or"}];
								
								oAttributeMapData_part.Projection = {
									PartName : true,
									PartRevision : true
								};
								$.ajax({	type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(oAttributeMapData_part),
											dataType : "json",
											success : function(data) {
												partIdCombo.addItem(new sap.ui.core.ListItem({text : "Select"}));
													for (var i = 0; i < data.length; i++) {
														partIdCombo.addItem(new sap.ui.core.ListItem({text : data[i].PartName+ "__"+ data[i].PartRevision
													    }));
													}
													partIdCombo.setValue("");
											},
											error : function(response) {
											   	    sap.m.MessageToast.show("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													sap.m.MessageToast.show(JSON.stringify(response.responseText));
												else
													sap.m.MessageToast.show("Invalid Service Name");
											},

										});
								
//								
							     function verifyInputField()
									{
							    	 	var validationRegex ={ATA_208_INTEGER_FLOAT :  /^((\d+$)|(\d{1,10}\.(?=\d{1,5})))/};
							    	 	var totalloss=null;
										var lossReceived= parseFloat( receivingQuantityTF.getValue());
										var lossQuantityValue= lossQtyTF.getValue();

										var recievedstartDate = recievedDateTF.getValue().substring(0,10);
				                        var expiryendDate = expiryDateTF.getValue().substring(0,10);
		                            	var manufacturedDate = manufacturedDateTF.getValue().substring(0,10);
									
										if (!poNumberFlag
												|| poNumbertxt.getValue().trim() == '') {
											poNumbertxt
													.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("PO Number Should not be Empty");
											return false;
										}
										if (batchNumberTF.getValue().trim() == '') {
											batchNumberTF
													.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Receiving Batch Number Should not be Empty");
											return false;
										}
										if (actualQuantityTF.getValue().trim() == '') {
											actualQuantityTF
													.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Actual Quantity Should not be Empty");
											return false;
										}
										if (actualQuantityTF.getValue().trim() == 0) {
											
											sap.m.MessageToast.show("Actual Quantity should not be zero !");
											return false;
										}
										
										
										if (!actualQuantityTF.getValue().match(validationRegex.ATA_208_INTEGER_FLOAT)) {
											//actualQuantityTF.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Actual Quantity Should be Float or Integer !");
											return false;
										}
										
										if (receivingQuantityTF.getValue().trim() == '') {
											receivingQuantityTF
													.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Receiving Quantity Should not be Empty");
													
											return false;
										}
										if (receivingQuantityTF.getValue().trim() == 0) {
											
											sap.m.MessageToast.show( "Receiving Quantity should not be zero !");
											return false;
										}
										if (!receivingQuantityTF.getValue().match(validationRegex.ATA_208_INTEGER_FLOAT)) {
											//actualQuantityTF.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Receiving Quantity Should be Float or Integer !");
											return false;
										}
										if (parseFloat( receivingQuantityTF.getValue()) > parseFloat(actualQuantityTF.getValue())) {
											
											sap.m.MessageToast.show( "Receiving Quantity should be less than or equal to Actual Quantity !");
											return false;
										}
										
										
										if(lossQuantityValue===""){
										 totalloss=lossReceived;
										}else{
										    var loss=parseFloat(lossQuantityValue);
									     totalloss=lossReceived+loss;
										}
										console.log("checking",totalloss);
										if (totalloss < parseFloat(actualQuantityTF.getValue())) {
											
											sap.m.MessageToast.show("Please select the Loss Reason !");
											return false;
										}
										
										
										
										/*if (lossQtyTF.getEditable()
												&& (!lossQtyFlag || lossQtyTF.getValue()
														.trim() == '')) {
											lossQtyTF
													.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Loss Quantity Should not be Empty");
											return false;
										}*/
										if (manufacturedDateTF.getValue() == '') {
											manufacturedDateTF
													.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Please Select Manufactured Date!");
											return false;
										}
										if (expiryDateTF.getValue() == '') {
											expiryDateTF
													.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Please Select Expiry Date!");
											return false;
										}
										if (recievedDateTF.getValue() == '') {
											recievedDateTF
													.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Please Select Received Date!");
											return false;
										}
										if(expiryendDate  < recievedstartDate )
					                   	{
											recievedDateTF.setValueState(sap.ui.core.ValueState.Error);
											sap.m.MessageToast.show("Please Select Correct Received Date");
							                return false;
					                    	}
					                    	if( recievedstartDate < manufacturedDate)
					                    	{
					                    	recievedDateTF.setValueState(sap.ui.core.ValueState.Error);
										   	sap.m.MessageToast.show("Please Select Correct Received Date");
							                return false;
					                    	}
					                    	
					        //**** Received and Actual Quantity Length Validation ***//
		                    var receivedLengthCheck=[];
							receivedLengthCheck=receivingQuantityTF.getValue().split(".");
							
						 if (receivedLengthCheck[0].length>7) {
						     
						     	receivingQuantityTF.setValueState(sap.ui.core.ValueState.Error);
										   	sap.m.MessageToast.show("Received Quantity length must be like eg:1234567.123 !");
								
								return false;
							}
						 if (receivedLengthCheck[1]!=undefined) {
						 if (receivedLengthCheck[1].length>3) {
								receivingQuantityTF.setValueState(sap.ui.core.ValueState.Error);
										   	sap.m.MessageToast.show("Received Quantity length must be like eg:1234567.123 !");
								return false;
							}}	
							
							    var actualdLengthCheck=[];
							actualdLengthCheck=actualQuantityTF.getValue().split(".");
							
						 if (actualdLengthCheck[0].length>7) {
								actualQuantityTF.setValueState(sap.ui.core.ValueState.Error);
										   	sap.m.MessageToast.show("Actual Quantity length must be like eg:1234567.123 !");
								return false;
							}
						 if (actualdLengthCheck[1]!=undefined) {
						 if (actualdLengthCheck[1].length>3) {
								actualQuantityTF.setValueState(sap.ui.core.ValueState.Error);
										   	sap.m.MessageToast.show("Actual Quantity length must be like eg:1234567.123 !");
								return false;
							}}	
							//--------------------------End------------------------//
							
					                    	
					                    	
					                    	
										
					                    	receivingQuantityTF.setValueState(sap.ui.core.ValueState.None);
					                    	actualQuantityTF.setValueState(sap.ui.core.ValueState.None);
										manufacturedDateTF.setValueState(sap.ui.core.ValueState.None);
										expiryDateTF.setValueState(sap.ui.core.ValueState.None);
										recievedDateTF.setValueState(sap.ui.core.ValueState.None);
										
										return true;
									
									
									}
								
								
								
								function createPartMaster() {
									var createJSONData = {};
									var data = {};
									var ativity = activitycombo.getSelectedItem().getText();
									if(ativity =="Receiving Material"){
									
									if (verifyInputField()) {
										 
										var partid = partIdCombo.getSelectedItem().getText().split("__");
										var lossReason = lossDefectscombo.getSelectedItem().getText();
										data.PartNumber = partid[0];
										data.PartRevision = partid[1];

										data.UOM = uomcombo.getValue();
										data.ReceivedQuantity = parseFloat(receivingQuantityTF.getValue());
										if (lossReason != "NA") {
											data.LossQuantity = parseFloat(lossQtyTF.getValue());
											data.LossReason = lossDefectscombo.getSelectedItem().getText();
											data.Comment = commenttxt.getValue();
										}

										data.SupplierName = supplierNamecombo.getSelectedItem().getText();
										data.PONumber = poNumbertxt.getValue();
										data.TransporterName = transporterNamecombo.getSelectedItem().getText();
										data.BatchNumber = batchNumberTF.getValue();
										data.ManufacturerName = manufacturerNamecombo.getSelectedItem().getText();
										data.QCStatus = "OPEN";
										data.ProcessedBy = sessionUserId;

										data.RecievedDate = new Date(recievedDateTF.getValue());
										data.ManufacturedDate = new Date(manufacturedDateTF.getValue());
										data.ExpiryDate = new Date(expiryDateTF.getValue());

										data.ActualQuantity = parseFloat(actualQuantityTF.getValue());

										createJSONData.JSONEntityData = data;
									/*	createJSONData.KeyData = {
												PONumber : poNumbertxt.getValue()
											};*/
										$
												.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/designer/MaterialMaster.xsjs",
													contentType : "application/json",
													data : JSON
															.stringify(createJSONData),
													dataType : "json",
													success : function(response) {
														console.log("Result==>",
																response);
														sap.m.MessageToast.show(JSON.stringify(response));
														loadMaterialMaster();
														receivingQuantityTF.setValue("");
														actualQuantityTF.setValue("");
														lossQtyTF.setValue("");
													}
												});
									} /*else {
										sap.m.MessageToast.show("Please enter the input fields.");
									}*/
									}else{
										if(partMasterKey != null){
											eSigDialog.open();
											eSigDialog.addContent(ESignBox);
										}
										else{
											sap.m.MessageToast.show("Select Aproved Part Number.");
										}
									}

								}
						
								eSigDialog = new sap.m.Dialog({
									title: "E-Signature",
									beginButton : new sap.m.Button({
										text : "Close",
										press : function() {
											
											eSigDialog.close();
										}
									})
								});
								
								materialMasterDataTable.attachSelectionChange(function(oEvent) {

									var rowIndex = oEvent.getParameter("listItem");
									var status = rowIndex.getBindingContext().getProperty(
											"QCStatus", rowIndex);
									if (status == "APPROVED") {
										
										partMasterKey=rowIndex.getBindingContext().getProperty(
												"PartMasterKey", rowIndex);
										console.log("partMasterKey--",partMasterKey);
									}
								});
								
								
								eSignButton
										.attachPress(function() {
											var eSignData = {};
											var userid = eSignUserInput.getValue();
											var password = eSignUserPasswordInput.getValue();

											if (userid == '') {
												sap.m.MessageToast.show(ValidationMessages.ATA_004_USER_ID_EMPTY);

											} else {
												if (password == '') {
													sap.m.MessageToast.show(ValidationMessages.ATA_005_PASSWORD_EMPTY);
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
																					"Esign Respose: ",
																					response);
																	sap.m.MessageToast.show("Esign Respose: "+ response);
																	if (typeof response === "undefined") {

																		sap.m.MessageToast.show("Soming went wrong...Check with Administrator");
																		console
																				.log("Soming went wrong...Check with Administrator");
																	} else {

																		if (response === "loginSuccess") {
																			sap.m.MessageToast.show("Esign Respose1: "
																							+ response);

																			
																			
																			var createJSONData = {};
																			var data = {};

																			if (partMasterKey!=null) {
																				
																				data.PartMasterKey = partMasterKey;
																				data.ESigUserId = userid;

																				
																				createJSONData.JSONEntityData = data;
																				$
																						.ajax({
																							type : "POST",
																							url : "/AtachiNGIMES/xsds/shopfloor/AuthorizeReceivedMaterial.xsjs",
																							contentType : "application/json",
																							data : JSON
																									.stringify(createJSONData),
																							dataType : "json",
																							success : function(response) {
																								console.log("Result==>",
																										response);
																								sap.m.MessageToast.show(JSON.stringify(response));
																								loadMaterialMaster();
																								receivingQuantityTF.setValue("");
																								actualQuantityTF.setValue();
																								lossQtyTF.setValue("");
																							}
																						});
																			} else {
																				sap.m.MessageToast.show("Please Select Approved Material Below.");
																			}
																			
																			
																			eSigDialog
																					.close();

																		} else {
																			eSignResponseTV
																					.setText("Esign Respose: "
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
																	eSignResponseTV
																			.setText("Esign Respose: "
																					+ response);
																},

															});
												}

											}
										});
								
								
						      function loadMaterialMaster() 
								{
						    	  
						    	    var viewData = {};
									viewData.EntityName = "MaterialMaster";
									viewData.Limit = 500;
									$.ajax({type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
												contentType : "application/json",
												data : JSON.stringify(viewData),
												dataType : "json",
												success : function(datavalue) 
												{
													console.log("datavalue",datavalue);
													
													materialUserModel.setData({contextRows: datavalue});
													materialMasterDataTable.setModel(materialUserModel);
								  					materialMasterDataTable.bindAggregation("items", { path: "/contextRows", template : materialMasterStorageTemplate});
								      				
												},
												error : function(response) 
												{
													sap.m.MessageToast.show("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														sap.m.MessageToast.show(JSON.stringify(response.responseText));
													else
														sap.m.MessageToast.show("Invalid Service Name");
												},

											});
									
								
								}
						 
						return vbox;

					}
					}

				});


