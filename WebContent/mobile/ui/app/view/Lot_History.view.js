sap.ui.jsview(
				"app.view.Lot_History",
				{
					getControllerName : function() {
						return "app.view.Lot_History";
					},
					createContent : function(oController) {
					
						var LotHistoryPage = new sap.m.Page({
							  showNavButton:true,
							  title:"Lot History ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
							  footer : oFooter,navButtonTap: function(){
								  if(saveLaunchPad!="" ){
										app.to("launchPad");
									}
									else{
									app.to("screenSelection");
									}
								  
							  },
					          content: getControls()
					          }).addStyleClass("BackgroundStyle");
          	return LotHistoryPage;
          	
          	function getControls() {
          		    getContent =[];
          		    var vbox = new sap.m.FlexBox("lotHistory", {
          			items : [ LotHistUnitLabel = new sap.m.Text({
          				text : "Lot Number:"				
          			}).addStyleClass("label1"), 
          			LotHistUnitNumber = new sap.m.SearchField({
          				placeholder : "Enter Lot Number",
          				liveChange : function(){onChangeUnitNumber(LotHistUnitNumber.getValue());},
          				width:'250px'
          			}), 
          			LotHistOrderLabel = new sap.m.Text({
          				text : "Order Number :"
          			}).addStyleClass("label1"),
          			LotHistOrderNumber = new sap.m.Text().addStyleClass("label2"),
          			LotHistOrderItemLabel = new sap.m.Text({
          				text : "Order Item Number :"
          			}).addStyleClass("label1"), 
          			LotHistOrderItemNumber = new sap.m.Text().addStyleClass("label2"),
          			LotHistOrderDateLabel = new sap.m.Text({
          				text : "Planned Completion Date :"
          			}).addStyleClass("label1"), 
          			LotHistOrderDate = new sap.m.Text().addStyleClass("label2"),
          			selectLotHistLabel = new sap.m.Text({
          				text : "Select LotHistory :"
          			}).addStyleClass("label1"),
          			selectLotHistInput = new sap.m.Select({
          				placeholder: 'Select LotHistory',
          				width:'250px'
          				//items : getFields()
          				//,selectionChange : searchDetails
          			}), selectLotHist = new sap.m.Button({
          				text : 'GO',
          				type : sap.m.ButtonType.Accept,
          				press : searchDetails
          			}).addStyleClass("buttonStyle"),
          			  new sap.m.Panel({

                         content: [
          			historyContentDataTable = new sap.m.Table({
			      				    growing : true,  width : "1000px",
			      				    growingThreshold: 3,
			      				    inset : false,
			      				    mode: "SingleSelectLeft",
			      				    showUnread : true,
			      				    growingScrollToLoad : false})
			      				  ], width: screen.width+"px"}), 
			      				    new sap.m.ScrollContainer({
	      				 				  
		                            	 width : screen.width+"px",
		                                 horizontal : true,
		                                 vertical : true,
		                                 		                            	 
	      				 					  
	      				 					}).addContent(historyContentDataTable),
          			],
          			direction : "Column",
          			justifyContent : sap.m.FlexJustifyContent.SpaceAround,
          			alignItems : sap.m.FlexAlignItems.Center,
          			fitContainer : true
          		});
          		  var LothistoryModel = new sap.ui.model.json.JSONModel();
          		    
          		LotHistOrderNumber.bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
          		LotHistOrderItemNumber.bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderItemNumber");
          		LotHistOrderDate.bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderKey/PlannedCompletionDate");
          		 
	
          		  var UNIT_HISTORY_PRO = {
							UnitKey:{UnitKey:true,OrderItemObj : {OrderItemNumber : true,
								OrderKey : {OrderNumber : true,PlannedCompletionDate : true,
								}}},
							CurrentOperationName : true,
							QtyCreated : true,
							QtyStarted : true,
							QtyCompleted : true,
							WorkFlowName : true,
							UnitHistoryKey : true,
							Status : true,
							ESignature : true,
							CreationTime : true,
							Transactions : {
								EmployeeId : true,
								EquipmentName : true,
								ProductionLine : true
							}
						};
          		var UNIT_HISTORY_PROJECTION = {
          				UnitKey:{UnitNumber:true},
          			CurrentOperationName : true,
          			QtyCreated : true,
          			QtyStarted : true,
          			QtyCompleted : true,
          			WorkFlowName : true,
          			UnitHistoryKey : true,
          			Status : true,
          			ESignature : true,
          			CreationTime : true,

          			Transactions : {
          				EmployeeId : true,
          				EquipmentName : true,
          				ProductionLine : true
          			}
          		};
          		  function onChangeUnitNumber(unitNumber)
				    {    LothistoryModel.setData("");
					     sap.ui.getCore().setModel(LothistoryModel,"unitModelValue");
          			     selectLotHistInput.removeAllItems();
						 var viewData = {};
						 viewData.EntityName  = "UnitHistory";
						 viewData.Match       = {UnitKey : {UnitNumber : unitNumber}};
						 viewData.Projection  = {
									UnitKey:{UnitKey:true,OrderItemObj : {OrderItemNumber : true,
										OrderKey : {OrderNumber : true,PlannedCompletionDate : true,
										}}}};
						  		 $.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
								contentType : "application/json",
								data : JSON.stringify(viewData),dataType : "json",
								success : function(unitDatavalue) 
								{    
									
									if (unitDatavalue != null&& unitDatavalue.length > 0) {
										getFields();
										//unitKey = unitDatavalue[0].UnitKey;
										LothistoryModel.setData(unitDatavalue[0]);
										sap.ui.getCore().setModel(LothistoryModel,"unitModelValue");
									}
			          			   
								
							},error : function(response) {
								console.log("Request Failed==>",response);
								if (response.responseText.indexOf('<html>') == -1)
									sap.m.MessageToast.show(JSON.stringify(response.responseText));
								else
									sap.m.MessageToast.show("Invalid Service Name");
							
				           }
						
						}); 
						  		 
						  		 
						 var lotSplit = {};
						 lotSplit.EntityName = "LotContents";
						 if(unitNumber!=null)
							  if(unitNumber.split("_").length>1)
										 lotSplit.Match      = {UnitKey : {UnitNumber : unitNumber}};
									 else
										 lotSplit.Match      = {Ancestor : unitNumber};
								         lotSplit.Projection = {ChildLotNumber:true};
									  		 $.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(lotSplit),dataType : "json",
											success : function(unitDatavalue1) 
											{  	
												if(unitDatavalue1!=null &&unitDatavalue1!=''){
													for(var i=0;i<unitDatavalue1.length;i++){
														selectLotHistInput.addItem(new sap.ui.core.ListItem({text:unitDatavalue1[i].ChildLotNumber+"/Child_Lot"}));
														getContent[getContent.length]=unitDatavalue1[i].ChildLotNumber;
													
													}
													getContent[getContent.length]=unitNumber;
												}
												},error : function(response) {
													console.log("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														sap.m.MessageToast.show(JSON.stringify(response.responseText));
													else
														sap.m.MessageToast.show("Invalid Service Name");
												
									           }									
											});  	
						  
				    }   
          		var arrayOfFields=[];
          		arrayOfFields[0]="Lot History";
          		arrayOfFields[1]="Lot Split";
          		arrayOfFields[2]="Lot Loss/Gain";
          		arrayOfFields[3]="Lot Serialization History";
					
			
				
          		function getFields() 
          		{
          			for(var i=0;i<arrayOfFields.length;i++)
          			selectLotHistInput.addItem(new sap.ui.core.ListItem({text:arrayOfFields[i]}));
          		/*	var items = [ new sap.ui.core.ListItem( {
          				text : "Lot History"
          			}), new sap.ui.core.ListItem({
          				text : "Lot Split"
          			}), new sap.ui.core.ListItem({
          				text : "Lot Loss/Gain"
          			})
          			];
          			return items;*/
          		}
          		
          	
			 
          		
          	  lotHistopryTemplate = new sap.m.ColumnListItem({
		    		type : "Navigation",
		    		unread : false,
		    		vAlign : "Middle",
		    		cells : [
		    		         new sap.m.Text({
		    		        	 text : "{Transactions/EquipmentName}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{Status}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{CurrentOperationName}",
		    		        	 wrapping : false
		    		         }), 
		    		         new sap.m.Text({
		    		        	 text: "{QtyCreated}",
		    		        	 wrapping : false
		    		         }), 
		    		         new sap.m.Text({
		    		        	 text: "{QtyStarted}",
		    		        	 wrapping : false
		    		         }), 
		    		         new sap.m.Text({
		    		        	 text: "{QtyCompleted}",
		    		        	 wrapping : false
		    		         })
		    		         ]
		    	});
          	  
          	
          	lotSplitTemplate = new sap.m.ColumnListItem({
	    		type : "Navigation",
	    		unread : false,
	    		vAlign : "Middle",
	    		cells : [
	    		         new sap.m.Text({
	    		        	 text : "{ChildLotNumber}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{MergedWithParent}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{LotQuantity}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{Ancestor}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{MergedAtOperation}",
	    		        	 wrapping : false
	    		         })
	    		         ]
	    	});
          	
          	lossGainTemplate = new sap.m.ColumnListItem({
	    		type : "Navigation",
	    		unread : false,
	    		vAlign : "Middle",
	    		cells : [
	    		         new sap.m.Text({
	    		        	 text : "{LotNumber}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{OperationName}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{Loss}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{Gain}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{OriginalQuantity}",
	    		        	 wrapping : false
	    		         })
	    		         ]
	    	});
          	
          	lotSerializedTemplate = new sap.m.ColumnListItem({
	    		type   : "Navigation",
	    		unread : false,
	    		vAlign : "Middle",
	    		cells : [new sap.m.Text({
	    		        	 text : "{UnitKey/UnitNumber}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{ProcessedAs}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{CreationTime}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{Transactions/ProductionLine}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{Transactions/EquipmentName}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{Status}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{CurrentOperationName}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{QtyCreated}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{QtyStarted}",
	    		        	 wrapping : false
	    		         }),new sap.m.Text({
	    		        	 text: "{QtyCompleted}",
	    		        	 wrapping : false
	    		         })
	    		         ]
	    	});
      	  
          	
                function LotHistoryLoad()
          		{
          			historyContentDataTable.removeAllColumns();            			
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "EquipmentName"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "CurrentOperationName"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "QtyCreated"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "QtyStarted"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "QtyCompleted"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			 var unitNumber=LotHistUnitNumber.getValue();
          			 var viewData = {};          			 
					 viewData.EntityName  = "UnitHistory";
					 viewData.Match       = {UnitKey : {UnitNumber : unitNumber}};
					 viewData.Projection  = UNIT_HISTORY_PRO;
					  		 $.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
							contentType : "application/json",
							data : JSON.stringify(viewData),dataType : "json",
							success : function(unitDatavalue) 
							{  
								 var unitHistoryModel = new sap.ui.model.json.JSONModel();
								 unitHistoryModel.setData({contextRows: unitDatavalue});
								 historyContentDataTable.setModel(unitHistoryModel);
				      			 historyContentDataTable.bindAggregation("items", { path: "/contextRows", template : lotHistopryTemplate});
								
									
							},error : function(response) {
							console.log("Request Failed==>",response);
							if (response.responseText.indexOf('<html>') == -1)
								sap.m.MessageToast.show(JSON.stringify(response.responseText));
							else
								sap.m.MessageToast.show("Invalid Service Name");
						
			           }
					
					}); 
          		}
				
                
             function lotSerialization(){
            		var lotSplit = {};
            		 var unitNumber=LotHistUnitNumber.getValue();
					lotSplit.EntityName = "LotContents";
					 if(unitNumber!=null)
						 if(unitNumber.split("_").length>1)
							 lotSplit.Match      = {UnitKey : {UnitNumber : unitNumber}};
						 else
							 lotSplit.Match      = {Ancestor : unitNumber};
					         lotSplit.Projection = {UnitKey:{UnitNumber:true},ChildLotNumber:true, ChildSequence:true,SplitLevel:true,MergedWithParent:true,LotQuantity:true,Ancestor:true,SplitAtOperation:true,
							 MergedAtOperation:true,EqualSplit:true};
						  		 $.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
								contentType : "application/json",
								data : JSON.stringify(lotSplit),dataType : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue1) 
								{  	
									
								
									getContent=[];
									getContent[getContent.length]= unitNumber;	
									if(unitDatavalue1.length>0){
										for(var i=0;i<unitDatavalue1.length;i++){
											console.log("unitDatavalue1[i].ChildLotNumber",getContent);
											console.log("unitDatavalue1[i].ChildLotNumber",unitDatavalue1[i].ChildLotNumber);
											childData(unitDatavalue1[i].ChildLotNumber);
											//removeContent[removeContent.length]=unitDatavalue1[i].ChildLotNumber+"_1";
											getContent[getContent.length]=unitDatavalue1[i].ChildLotNumber;
										}
										
										LotSerializationHistory(getContent);													
										
									}
									else
										LotSerializationHistory(getContent);
									
										
										
							}/*,error : function(response) {
								console.log("Request Failed==>",response);
								if (response.responseText.indexOf('<html>') == -1)
									ServerResponse.setText(JSON.stringify(response.responseText));
								else
									ServerResponse.setText("Invalid Service Name");
							
				           }	*/								
						});  	
            	 
            	 
            	 
            	 
             }   
                
                
                
          	function LotSerializationHistory()
          	{
          		var UNIT_HISTORY_PRODUCTION = {
						UnitKey:{UnitNumber:true,OrderItemObj : {OrderItemNumber : true,
							OrderKey : {OrderNumber : true,PlannedCompletionDate : true,
							}}},
						CurrentOperationName : true,
						QtyCreated : true,
						QtyStarted : true,
						QtyCompleted : true,
						WorkFlowName : true,
						Status : true,
						CreationTime : true,
						ProcessedAs: true, 
						SelfProcessingAllowed:true, 
						Transactions : {
							EmployeeId : true,
							EquipmentName : true,
							ProductionLine : true,
							
						}
					};          		
          		 historyContentDataTable.removeAllColumns();
          		 historyContentDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "UnitKey/UnitNumber"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      })); 
    			historyContentDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "ProcessedAs"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      })); 
    			historyContentDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "CreationTime"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      })); 
    			historyContentDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "Transactions/ProductionLine"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      })); 
    			historyContentDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "Transactions/EquipmentName"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      })); 
    			historyContentDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "CurrentOperationName"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      })); 
  			historyContentDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "QtyCreated"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      })); 
  			historyContentDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "QtyStarted"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      }));
  			historyContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "QtyCompleted"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      }));
    			
      			 var serializedData = {};
		  		 serializedData.EntityName  = "RuntimeUnitStatus";
		  		 serializedData.Condition   = [{ColumnName : "ProcessedAs",Value :getContent}];
		  		 serializedData.TimeZone    = [{ColumnName :"PlannedCompletionDate"},{ColumnName :"CreationTime"}];
		  		 serializedData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
		  		 serializedData.Projection  = UNIT_HISTORY_PRODUCTION;
				  		 $.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(serializedData),dataType : "json",
						success : function(serilizedDatavalue) 
						{  
							 var lotSerializedModel = new sap.ui.model.json.JSONModel();
							 lotSerializedModel.setData({contextRows: serilizedDatavalue});
							 historyContentDataTable.setModel(lotSerializedModel);
			      		     historyContentDataTable.bindAggregation("items", { path: "/contextRows", template : lotSerializedTemplate});
			      	    },error : function(response) {
			      	    	sap.m.MessageToast.show("Request Failed==>",response);
						if (response.responseText.indexOf('<html>') == -1)
							sap.m.MessageToast.show(JSON.stringify(response.responseText));
						else
							sap.m.MessageToast.show("Invalid Service Name");
					
		           }
				
				}); 
		
          	}
          		function LotSplit()
          		{  	
          			historyContentDataTable.removeAllColumns();         			
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "ChildLotNumber"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "MergedWithParent"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "LotQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "Ancestor"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "MergedAtOperation"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
          			
          			var unitNumber=LotHistUnitNumber.getValue();
          			var lotSplit = {};
					lotSplit.EntityName = "LotContents";
					 if(unitNumber!=null)
						 if(unitNumber.split("_").length>1)
							 lotSplit.Match      = {UnitKey : {UnitNumber : unitNumber}};
						 else
							 lotSplit.Match      = {Ancestor : unitNumber};
					         lotSplit.Projection = {ChildLotNumber:true,MergedWithParent:true,LotQuantity:true,Ancestor:true,MergedAtOperation:true};
						  		 $.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
								contentType : "application/json",
								data : JSON.stringify(lotSplit),dataType : "json",
								success : function(unitDatavalue) 
								{  
									 var lotsplitModel = new sap.ui.model.json.JSONModel();
									 lotsplitModel.setData({contextRows: unitDatavalue});
									 historyContentDataTable.setModel(lotsplitModel);
					      			 historyContentDataTable.bindAggregation("items", { path: "/contextRows", template : lotSplitTemplate});
					      			 
									
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										sap.m.MessageToast.show(JSON.stringify(response.responseText));
									else
										sap.m.MessageToast.show("Invalid Service Name");
								
					           }
							
							}); 
								
          		}
          		function LossGainLoad()
          		{
          						historyContentDataTable.removeAllColumns();
			          			historyContentDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "LotNumber"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
			          			historyContentDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "OperationName"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
			          			historyContentDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "Loss Quantity"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
			          			historyContentDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "Gain Quantity"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
			          			historyContentDataTable.addColumn(new sap.m.Column({
								      header: new sap.m.Label({text: "OriginalQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
								      hAlign : "Left",
								      popinDisplay : "Inline",
								      minScreenWidth : "XXSmall",
								      width : "40%",
								      })); 
          			
			          			var lotGain = {};											
								lotGain.EntityName  = "LotLossGain";
								lotGain.Condition = [{ColumnName : "LotNumber",Value :getContent}];
								lotGain.Projection  = {LotNumber:true,OperationName:true,UserName:true,ContextKey:{ContextId:true},Loss:true,Gain:true,ReasonCodeName:true,AdjustmentDate:true,CurrentQuantity:true,OriginalQuantity:true};
								$.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
								contentType : "application/json",
								data : JSON.stringify(lotGain),dataType : "json",
								success : function(unitDatavalue2) 
								{
									 var lotLossGainModel = new sap.ui.model.json.JSONModel();
									 lotLossGainModel.setData({contextRows: unitDatavalue2});
									    historyContentDataTable.setModel(lotLossGainModel);
					      		    	historyContentDataTable.bindAggregation("items", { path: "/contextRows", template : lossGainTemplate});
					      			 
							},error : function(response) {
								console.log("Request Failed==>",response);
								if (response.responseText.indexOf('<html>') == -1)
									sap.m.MessageToast.show(JSON.stringify(response.responseText));
								else
									sap.m.MessageToast.show("Invalid Service Name");
							
				           }
						
						}); 
          		}
          		function ChildLotLoad(DHRDetails)
          		{
          			historyContentDataTable.removeAllColumns();
          			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "EquipmentName"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
        			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
        			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "CurrentOperationName"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
        			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "QtyCreated"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
        			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "QtyStarted"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      })); 
        			historyContentDataTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "QtyCompleted"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      }));         			
          			 var unitNumber=DHRDetails.split("/");
          			 var viewData = {};
					 viewData.EntityName  = "UnitHistory";
					 viewData.Match       = {UnitKey : {UnitNumber : unitNumber[0]}};
					 viewData.Projection  = UNIT_HISTORY_PRO;					 
					  		 $.ajax({
							type : "POST",
						url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(viewData),dataType : "json",
						success : function(unitDatavalue) 
						{    
							var childHistoryModel = new sap.ui.model.json.JSONModel();
							childHistoryModel.setData({contextRows: unitDatavalue});
							historyContentDataTable.setModel(childHistoryModel);
			      			historyContentDataTable.bindAggregation("items", { path: "/contextRows", template : lotHistopryTemplate});
							
							
					},error : function(response) {
						console.log("Request Failed==>",response);
						if (response.responseText.indexOf('<html>') == -1)
							sap.m.MessageToast.show(JSON.stringify(response.responseText));
						else
							sap.m.MessageToast.show("Invalid Service Name");
					
		           }
				
				}); 
          		}
          		
          		function inputValidation(){
          			if(LotHistUnitNumber.getValue() == ""){
          	    	
          	    		sap.m.MessageToast.show("Please enter Lot Number !");
          	    		return false;
          	    	}
          	    	if(selectLotHistInput.getSelectedItem().getText()==""){
          	    		
          	    		sap.m.MessageToast.show("Please select Lot History !");
          	    		return false;
          	    	}
          	    	return true;
          		}
          		function searchDetails() 
          		{
          			if(inputValidation()){
          			   var DHRDetails = selectLotHistInput.getSelectedItem().getText();          					   
          			   if(DHRDetails == '' && DHRDetails == null) {
          				    sap.m.MessageToast.show("Please Enter the Lot Number");
							return;
						}else if (DHRDetails == 'Lot History') {
          							//screenAction.removeAllItems();
          							LotHistoryLoad();
          						}
          						else if (DHRDetails == 'Lot Split') {
          							//screenAction.removeAllItems();
          							LotSplit();
          						}
          						else if (DHRDetails == 'Lot Loss/Gain') {
          							//screenAction.removeAllItems();
          							LossGainLoad();
          						}
          						else if (DHRDetails == 'Lot Serialization History') {
          							//screenAction.removeAllItems();
          							lotSerialization();
          						}
          						else
          						{
          							  ChildLotLoad(DHRDetails);
          						}
          				
          		}
          	}
          		return vbox;

          	}
					
					   
					}
				});