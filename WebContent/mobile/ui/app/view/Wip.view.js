sap.ui.jsview(
				"app.view.Wip",
				{

					getControllerName : function() {
						return "app.view.Wip";
					},

					createContent : function(oController) {
						
						 var WipPage = new sap.m.Page({
							 headerContent : pull(),
						      title:"Work In Progress ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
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
						      

						  return WipPage;
						  
						  function pull()
						  {
							  var vbox = new sap.m.VBox({
									items : [
							     pullToRefresh = new sap.m.PullToRefresh({
								refresh: function(){
								// pullToRefresh.setDescription("Loaded");
								 	    //this.getControls();
									   // pullToRefresh.hide();
									    var WipPage = new sap.m.Page({
											 headerContent : pull(),
										      title:"Work In Progress ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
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
										      

										  return WipPage;
							
							
								  }
							    })
									         
								],
								justifyContent : sap.m.FlexJustifyContent.Start,
								alignItems : sap.m.FlexAlignItems.Center
								});
							  return vbox;
						  }
						  function getControls() {
								var vbox = new sap.m.VBox({
									items : [
										  
											unitNumberLabel = new sap.m.Text({text:"Unit Number:"}).addStyleClass("label1"),
											unitSelectTF	= new sap.m.SearchField({width:'250px',placeholder:"Enter Unit Number",
												liveChange:function(){
													//clearallFields();
													onChangeUnitNumber(unitSelectTF.getValue());
						}				
												}),
												 panel =   new sap.m.Panel({
							                           content: [
							                      wipDataTable = new sap.m.Table({
								      				    growing : true,
								      				    growingThreshold: 3,
								      				    width: "800px",
								      				    inset : false,
								      				    mode: "SingleSelectLeft",
								      				    showUnread : true,
								      				    growingScrollToLoad : false,
								      				    selectionChange:function(oEvent) {}
								      				    })   
							                      ],
						                             width: "400px",
						                            
						                             }),
						                             scroll = new sap.m.ScrollContainer({
					      				 				  
						                            	 width : "400px",
						                                 horizontal : true,
						                                 vertical : true,
						                                 		                            	 
					      				 					  
					      				 					}),
					      				 					scroll.addContent(wipDataTable),
											],
									justifyContent : sap.m.FlexJustifyContent.Start,
									alignItems : sap.m.FlexAlignItems.Center
								});
								
								
								
								wipDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "UnitNumber"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
								      
								wipDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "OrderNumber"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
								      
								wipDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "OrderItemNumber"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      }));
								      
								wipDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
								 
								wipDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "PlannedCompletionDate"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      }));
								      
								wipDataTable.addColumn(new sap.m.Column({
									      header: new sap.m.Label({text: "QtyCreated"}).addStyleClass("sapMListTbl sapMLabel"),
									      hAlign : "Left",
									      popinDisplay : "Inline",
									      minScreenWidth : "XXSmall",
									      width : "40%",
									      })); 	
								wipDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "QtyStarted"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      }));
								
								      wipTemplate = new sap.m.ColumnListItem({
								    		type : "Navigation",
								    		unread : false,
								    		vAlign : "Middle",
								    		cells : [
								    		         new sap.m.Text({
								    		        	 text : "{UnitKey/UnitNumber}",
								    		        	 wrapping : false
								    		         }),
								    		         new sap.m.Text({
								    		        	 text: "{UnitKey/OrderItemObj/OrderKey/OrderNumber}",
								    		        	 wrapping : false
								    		         }),
								    		         new sap.m.Text({
								    		        	 text: "{UnitKey/OrderItemObj/OrderItemNumber}",
								    		        	 wrapping : false
								    		         }), 
								    		         new sap.m.Text({
								    		        	 text: "{Status}",
								    		        	 wrapping : false
								    		         }), 
								    		         new sap.m.Text({
								    		        	 text: "{UnitKey/OrderItemObj/OrderKey/PlannedCompletionDate}",
								    		        	 wrapping : false
								    		         }), 
								    		         new sap.m.Text({
								    		        	 text: "{QtyCreated}",
								    		        	 wrapping : false
								    		         }), 
								    		         new sap.m.Text({
								    		        	 text: "{QtyStarted}",
								    		        	 wrapping : false
								    		         })
								    		         ]
								    	});
								      

								      var UNIT_STATUS_PROJECTION = {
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
								      		EmployeeId : true,
								      		
								      	}
								      };
								  	function createPartMaster() {
				                    	var createJSONData = {};
				                    	var data = {};
				                    		//data.PartMasterKey    = partNumbertxt.getValue();		                    	 
				                    	    if(verifyInputField())
				                    	    	{
				                    	    var partid               = partIdCombo.getValue().split("__");
				                    		data.PartNumber			 = partid[0];
				                    		data.PartRevision		 = partid[1];
				                    		data.PSerialNumber		 = pSerialNumbertxt.getValue();
				                    		data.ReceivingDefects 	 = receivingDefectscombo.getValue();
				                    		data.UOM				 = uomcombo.getValue();
				                    		data.ReceivedQuantity 	 = parseInt(receivingQtytxt.getValue());
				                    		data.LossQuantity		 = parseInt(lossQtytxt.getValue());
				                    		data.LossReason 		 = lossDefectscombo.getValue();
				                    		data.Comment 			 = lossReasontxt.getValue();
				                    		createJSONData.JSONEntityData = data;
				                    		$.ajax({	type : "POST",
				                    					url : "/AtachiNGIMES/xsds/designer/MaterialMaster.xsjs",
				                    					contentType : "application/json",
				                    					data : JSON.stringify(createJSONData),
				                    					dataType : "json",
				                    					success : function(response) {console.log("Result==>",response);
				                    					sap.m.MessageToast.show(JSON.stringify(response));
				                    						loadMaterialMaster();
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
				                    	    else
				                    	    	{
				                    	    	sap.m.MessageToast.show("Please correct the input fields.");
				                    	    	}
				                    			
				                    		
				                    }		              
									
								        onChangeUnitNumber(null);
										function onChangeUnitNumber(unitNumber)
									    {
											 var WIPModel = new sap.ui.model.json.JSONModel();		
											 var viewData = {};
											 viewData.EntityName  = "RuntimeUnitStatus";
											 viewData.Condition = [ {ColumnName : "Status",
													Value : [ "UNIT_QUEUED",
															"UNIT_STARTED"],
													ConType : "or"
												} ];
											 if(unitNumber!=null && unitNumber!='')
											 viewData.Match       = {UnitKey : {UnitNumber : unitNumber}};
											 viewData.OrderBy 	  = [{ColumnName :"UnitKey.UnitKey",Desc:false}];
											 viewData.Projection  = UNIT_STATUS_PROJECTION;
											  		 $.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
													contentType : "application/json",
													data : JSON.stringify(viewData),dataType : "json",
													success : function(unitDatavalue) 
													{    
														//sap.m.MessageToast.show("unitDatavalue",unitDatavalue);										
														if (unitDatavalue != null&& unitDatavalue.length > 0) {

															WIPModel.setData({contextRows: unitDatavalue});
															wipDataTable.setModel(WIPModel);
															wipDataTable.bindAggregation("items", { path: "/contextRows", template : wipTemplate});
										      				
															
														}else
															{
															     sap.m.MessageToast.show("Invalid Unit Number.");
															     //clearallFields();
															}
														
												},error : function(response) {
													sap.m.MessageToast.show("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														sap.m.MessageToast.show(JSON.stringify(response.responseText));
													else
														sap.m.MessageToast.show("Invalid Service Name");
												
									           }
											
											}); 
											  		 
									    }
								     
								return vbox;

							}
						  
					}
					

				});
