var ValidationRegex = {
			    		ATA_208_INTEGER_FLOAT :  /^((\d+$)|(\d{1,10}\.(?=\d{1,5})))/,	
			    };
sap.ui.jsview("app.view.Lot_LossGainDetails", {

	getControllerName: function() {
		return "app.view.Lot_LossGainDetails";
	},
	
	createContent : function(oController) {
		
		 var lossGainFlag = true;
		 var reasonCodeCombo = null;
		 var reasonTF = null;
			
    var LotLossGainPage = new sap.m.Page({
      title:"Lot LOSS_GAIN ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
      showNavButton: true,
      footer: oFooter,
      navButtonTap: function()
      {
        app.to("screenSelection");
      },
      content: getControls()
        }).addStyleClass("BackgroundStyle");
      

  return LotLossGainPage;
  
  
  function getControls() {
	    var vbox = new sap.m.FlexBox("showLotLossGainTable",{
	            items: [
	                    lotLabel = new sap.m.Text({text:"Lot Number:"}).addStyleClass("label1"),
	                    lotTF = new sap.m.SearchField({width:'250px',placeholder:"Enter Lot Number",
	                    liveChange:getFilterLot
	                    }),
	                    orderedQtyLable = new sap.m.Text({text:"Ordered Qty :"}).addStyleClass("label1"),
	                    orderedQtyTF = new sap.m.Input({placeholder:"Enter Ordered Qty",width:'250px'}),
	                    
	                    currentQtyLabel = new sap.m.Text({text:"Current Qty:"}).addStyleClass("label1"),
	                    currentQtyTF = new sap.m.Input({placeholder:"Enter Current Qty",width:'250px'}),
	                    
	                    lossLabel = new sap.m.Text({text:"Lot Gain:"}).addStyleClass("label1"),
	                    lossCheckBox = new sap.m.CheckBox({select: CheckboxClick}),/*select: function(oControlEvent)*///{
	                    	
	 
	                 
	                    reasonLabel = new sap.m.Text({text:"Gain Reason:"}).addStyleClass("label1"),
	                    reasonTF = new sap.m.Select({width:'250px'}),
	                    
	                    quintityLabel = new sap.m.Text({text:"Gain Qty:"}).addStyleClass("label1"),
	                    quintityTF = new sap.m.Input({placeholder:"Enter Gain Qty",width:'250px'}),
	                 
	                    lotButton = new sap.m.Button({text: 'Record Gain/Loss', 
	                        type: sap.m.ButtonType.Accept
	                        ,press: createLotDetails
	                      }).addStyleClass("buttonStyle"),
	                      panel =   new sap.m.Panel({
	                             
	                             content: [
	                      lotTable = new sap.m.Table("lotTable",{
	      				    growing : true,
	      				    growingThreshold: 3,
	      				    width: "800px",
	      				    inset : false,
	      				    mode: "SingleSelectLeft",
	      				    showUnread : true,
	      				    growingScrollToLoad : false
	      				    
	      				    }) 
	                    ],
                        width: screen.width+"px",
                       
                        }),
                        scroll = new sap.m.ScrollContainer({
				 				  
                       	 width : screen.width+"px",
                            horizontal : true,
                            vertical : true,
                            		                            	 
				 					  
				 					}),
				 					scroll.addContent(lotTable),
	                                    
	            ],
	            direction:"Column",
	            justifyContent: sap.m.FlexJustifyContent.Start,
	            alignItems: sap.m.FlexAlignItems.Center
	    });
  
	    lotLossGainModel = new sap.ui.model.json.JSONModel();
		lotLossGainHeader = new sap.m.Text().addStyleClass("label1");
		lotLossGainDialog = new sap.m.Dialog("lotLossGainDialogBox", {
			title: "Insert LotLossGain Items",
			content: [lotLossGain = new sap.m.VBox("lotLossGain",{
				 justifyContent: sap.m.FlexJustifyContent.Start,
				 alignItems: sap.m.FlexAlignItems.Center
		
			})
		
			], beginButton: new sap.m.Button({text: "Close", press: function() {
				lotLossGainDialog.close();
			}})});
		sap.ui.controller("app.view.Lot_LossGainDetails", {
		
		 
		});
		
		
		var reasonCodeTemplate = new sap.ui.core.ListItem({
		    text : "{reasonCodeName>ReasonCodesName}"
		  
		  }); 
		
		
	    lotTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "LotNumber"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "40%",
		      //demandPopin : true
		      })); 
	    lotTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "Gain"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "40%",
		      //demandPopin : true
		      })); 
	    lotTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "Loss"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "40%",
		      //demandPopin : true
		      }));
		 lotTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "CurrentQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "40%",
		      //demandPopin : true
		      })); 
		 
		 lotTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "OriginalQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "40%",
		      //demandPopin : true
		      })); 
		 
		 
		 function CheckboxClick(event) {
			  
			 
			  var value = event.getSource().getSelected();
			  if(value == true){
				  console.log("True part");
				  console.log("reasoon code",reasonTF.getSelectedItem().getText());   	   
		    	   lossCheckBox.setText("Loss Active");
		    	   lossLabel.setText("Lot Loss:");
		    	   quintityLabel.setText("Loss Quantity:");
		    	   reasonLabel.setText("Loss Reason:");
		    	   reasonTF.removeAllItems();
		    	   getReasoncode("LOSS REASON");
		    	   lotButton.setText("Record Loss");
		    	   lossGainFlag = false;
		    	 
		    	   
	    	   }else{
	    		   console.log("False part");
	    		   console.log("reasoon code",reasonTF.getSelectedItem().getText());
	    		   reasonTF.removeAllItems();
		    	   lossLabel.setText("Lot Gain:");
		    	   lossCheckBox.setText("Gain Active");
		    	   quintityLabel.setText("Gain Quantity:");
		    	   reasonLabel.setText("Gain Reason:");
		    	   getReasoncode("GAIN REASON");
		    	   lotButton.setText("Record Gain");
		    	   lossGainFlag = true;
		    	   
	    	   }
			}
		 
		     getReasoncode("GAIN REASON");
		     lossCheckBox.setText("Gain Active");
			function getReasoncode(category){ 
				
			var categoryValue =  category;
			var viewData = {};
			viewData.EntityName = "ReasonCodes";
			
			viewData.Condition = [{ColumnName : "Category",Value : categoryValue}];
			viewData.Projection = {ReasonCodesName:true};
			
			
			$
			 .ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
			
				success : function(data) {
					
					var result = data;
					
					for (var indexDCS = 0; indexDCS < result.length; indexDCS++) {
						console.log("reasoncode",result[indexDCS]);
						if (result[indexDCS] != "")
							
					reasonTF.addItem(new sap.ui.core.ListItem({text: result[indexDCS].ReasonCodesName}));
							
					}  	
				},
				error : function(response) {
					console.log(
							"Request Failed==>",
							response);
					if (response.responseText
							.indexOf('<html>') == -1)
						console.log(JSON.stringify(response.responseText));
					else
						console.log("Invalid Service Name");
				},
			
			});
			}
		 
		 function verifyAttibuteField(){
			  var lotnumber = lotTF.getValue(); 	
		  	  var currentqty = currentQtyTF.getValue();
		  	 var orderedQty = orderedQtyTF.getValue();
			  var lossGainValue = quintityTF.getValue();  
			 // var totalQty = currentqty + lossGainValue;
			 // var totalLess = currentqty - lossGainValue;
			  var totalQty = parseInt(currentqty)+parseInt(lossGainValue);
			  var totalLess = parseInt(currentqty) - parseInt(lossGainValue);
			  console.log("currentqty...",currentqty);
			  console.log("orderedQty...",orderedQty);
			  console.log("lossGainValue...",lossGainValue);
			  console.log("totalQty...",totalQty);
			
			  
			  
			    if(lotnumber == ""){
			    	sap.m.MessageToast.show("Please enter Lot Number.");
			    	return false;
			    }
			    else if(currentqty == ""){
			    	sap.m.MessageToast.show("Please enter Current Quantity.");
			    	return false;
			    }
			    else if(orderedQty == ""){
			    	sap.m.MessageToast.show("Please enter Order Quantity.");
			    	return false;
			    }
			    else if (lossGainValue.trim() == 0) {
			    	quintityTF
					.setValueState(sap.ui.core.ValueState.Error);
					sap.m.MessageToast.show("Gain/Loss Quantity should not be Empty or zero!");
					return false;
				} 
			    else if(lossGainValue == ""){
			    	sap.m.MessageToast.show("Please enter Gain/Loss Quantity.");
			    	return false;
			    }
			    
			    
			    else if(!lossGainValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
					{
			    	sap.m.MessageToast.show("Loss Quantity is Allowed Either Float Or Integer");
					//serverResponse.setText("");
					return false;
					}
			    
			    else if(parseFloat(currentqty) > parseFloat(orderedQty))
				{
		    	sap.m.MessageToast.show("Current Quantity should be Less than Ordered Quantity");
				//serverResponse.setText("");
				return false;
				}
				else if(lossGainFlag){
				 if(totalQty > orderedQty){
					 sap.m.MessageToast.show("Current Quantity + Gain Quantity should be less than Ordered Quantity.");
					// serverResponse.setText("");
					return false;
				}
				 return true;
				}
				else if(lotTF.getValue()==null||lotTF.getValue()=='')
					{
					sap.m.MessageToast.show("Please Enter the Lot Number");
					 return false;
					}
				else if(!lossGainFlag){
					
					 if(totalLess < 0 ){
						 sap.m.MessageToast.show("Total Quantity should be less than Ordered Quantity.");
						
							return false;
				}
					 return true;
				}
				return true;
			
			}
		
				
			 function createLotDetails() {
			      	
		    	  var lotnumber = lotTF.getValue();
		    	  var date = new Date();
		    	  var currentqty = currentQtyTF.getValue();
		    	  var lossGainValue = quintityTF.getValue();  
		    	  var data = {};
		  		     var createJSONData = {};
		  		     
		  		     if(verifyAttibuteField()){
		  		     
		  		     if(lossGainFlag){
		  		    	 
		  		    var gainValue = +currentqty + +lossGainValue;
				    console.log("gainValue--",gainValue); 
		  		     data.LotNumber = lotnumber;
		  			 data.UnitKey = lotnumber;
		  			 data.OperationName = CONTEXT_OBJECT.OperationName;
		  			 data.UserName = sessionUserId;
		  			 data.ContextKey = CONTEXT_OBJECT.ContextId;
		  			 data.Loss = 0;
		  			 data.Gain = quintityTF.getValue();
		  			 data.ReasonCodeName = reasonTF.getSelectedItem().getText();
		  			 data.AdjustmentDate = date;
		  			 data.CurrentQuantity = gainValue;
		  			 data.OriginalQuantity = orderedQtyTF.getValue();
		  		     }
		  		     else{
		  		    	 
		  		    	var lossValue = currentqty - lossGainValue;
				    	 console.log("lossValue--",lossValue);
				       	 data.LotNumber = lotnumber;
		  	  			 data.UnitKey = lotnumber;
		  	  			 data.OperationName = CONTEXT_OBJECT.OperationName;
		  	  			 data.UserName = sessionUserId;
		  	  			 data.ContextKey = CONTEXT_OBJECT.ContextId;
		  	  			 data.Loss = quintityTF.getValue();
		  	  			 data.Gain = 0;
		  	  		     data.ReasonCodeName = reasonTF.getSelectedItem().getText();
		  	  			 data.AdjustmentDate = date;
		  	  			 data.CurrentQuantity = lossValue;
		  	  			 data.OriginalQuantity = orderedQtyTF.getValue();
		  		     }
		  	        console.log("data",data);
		  			createJSONData.EntityName = "LotLossGain";
		  			createJSONData.SessionUser = sessionUserId;
		  			createJSONData.JSONEntityData = data;
		  			/*createJSONData.KeyData = {
		  					LotNumber : lotnumber  					
		  			 				
		  			};
		  				*/
		  			
		  			$
		  			.ajax({
		  				type : "POST",
		  				url : "/AtachiNGIMES/xsds/shopfloor/CreateLotLossGain.xsjs",
		  				contentType : "application/json",
		  				data : JSON
		  						.stringify(createJSONData),
		  				dataType : "json",

		  				success : function(response) {
		  					
		  					 sap.m.MessageToast.show(response);
		  					getFilterLot();
		  				},
		  				error : function(response) {
		  					console.log(
		  							"Request Failed==>",
		  							response);
		  					if (response.responseText
		  							.indexOf('<html>') == -1)
		  						//serverResponse.setText("Duplicate Key Value.");
		  						console.log(JSON.stringify(response.responseText));
		  					else
		  						console.log("Invalid Service Name");
		  				},

		  			});
		    }
		  		  
		      }
			 
			 LotLossGainTemplate = new sap.m.ColumnListItem({
					type : "Navigation",
					unread : false,
					vAlign : "Middle",
					cells : [
					         new sap.m.Text({
					        	 text : "{LotNumber}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{Gain}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{Loss}",
					        	 wrapping : false
					         }), 
					         new sap.m.Text({
					        	 text: "{CurrentQuantity}",
					        	 wrapping : false
					         }),
					         
					         new sap.m.Text({
					        	 text: "{OriginalQuantity}",
					        	 wrapping : false
					         })
					         ]
				});
			
			 
			 
		 function getFilterLot(){
			    orderedQtyTF.setEnabled(false);
				currentQtyTF.setEnabled(false);
				var filterValue = lotTF.getValue();
		    	  orderedQtyTF.setValue("");
		    	 // orderedQtyTF.setEnabled(true);
		  		  currentQtyTF.setValue("");
		  		//  currentQtyTF.setEnabled(true);
		  		var  lotfilterModel = new sap.ui.model.json.JSONModel();	
					var viewFilterData = {};
					viewFilterData.EntityName = "LotLossGain";
					viewFilterData.Match = {LotNumber:filterValue};
					viewFilterData.Projection = {LotNumber:true,OperationName:true,UserName:true,ContextKey:{ContextId:true},Loss:true,Gain:true,ReasonCodeName:true,AdjustmentDate:true,CurrentQuantity:true,OriginalQuantity:true};
					$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",

								contentType : "application/json",
								data : JSON.stringify(viewFilterData),
								dataType : "json",

								success : function(data) {
									
									var results = data;
									var len = results.length - 1;
									console.log("len",len);
									if(results != null	&& results.length > 0){
										orderedQtyTF.setValue(data[0].OriginalQuantity);
										orderedQtyTF.setEnabled(false);
										currentQtyTF.setValue(data[len].CurrentQuantity);
										currentQtyTF.setEnabled(false);
									console.log("in side loop");
									lotfilterModel.setData({lotTableValues: data});
									lotTable.setModel(lotfilterModel);
									lotTable.bindAggregation("items", { path: "/lotTableValues", template : LotLossGainTemplate});
									//lotTable.bindRows("/lotTableValues"); 
									
									} else
										{
										
										if(filterValue.split("_").length>1){
										var viewFilterData = {};
										viewFilterData.EntityName = "LotContents";
										viewFilterData.Match = {ChildLotNumber:filterValue};
										viewFilterData.Projection = {LotQuantity:true};
										$
												.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",

													contentType : "application/json",
													data : JSON.stringify(viewFilterData),
													dataType : "json",

													success : function(data) {
														
														//if(data>0){
														console.log("data...",data);
														orderedQtyTF.setValue(data[0].LotQuantity);
														orderedQtyTF.setEnabled(false);
														currentQtyTF.setValue(data[0].LotQuantity);
														currentQtyTF.setEnabled(false);
														//lotTable.bindRows("");
														/*}
														else
															 sap.m.MessageToast.show("No Results Found");*/
													},
													error : function(response) {
														console.log("Request Failed==>",
																response);
														if (response.responseText
																.indexOf('<html>') == -1)
															console.log(JSON
																			.stringify(response.responseText));
														else
															console.log("Invalid Service Name");
													},

												});
										}else
											{
											var viewFilterData = {};
											viewFilterData.EntityName = "RuntimeUnitStatus";									
											viewFilterData.Match ={UnitKey:{UnitNumber : filterValue},Status:"UNIT_STARTED"};
											viewFilterData.Projection = {QtyStarted:true};
											$
													.ajax({
														type : "POST",
														url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",

														contentType : "application/json",
														data : JSON.stringify(viewFilterData),
														dataType : "json",

														success : function(runtimeData) {
															
															if(runtimeData.length>0){
															console.log("data...",runtimeData);
															orderedQtyTF.setValue(parseFloat(runtimeData[0].QtyStarted));
															orderedQtyTF.setEnabled(false);
															currentQtyTF.setValue(parseFloat(runtimeData[0].QtyStarted));
															currentQtyTF.setEnabled(false);
														//	lotTable.bindRows("");
															}
															else
																 sap.m.MessageToast.show("Invalid Lot Number or Not Started.");
														},
														error : function(response) {
															console.log("Request Failed==>",
																	response);
															if (response.responseText
																	.indexOf('<html>') == -1)
																console.log(JSON
																				.stringify(response.responseText));
															else
																console.log("Invalid Service Name");
														},

													});
											}
										}

								},
								error : function(response) {
									console.log("Request Failed==>",
											response);
									if (response.responseText
											.indexOf('<html>') == -1)
										console.log(JSON
														.stringify(response.responseText));
									else
										console.log("Invalid Service Name");
								},

							});
				

			
			 }
			 
		 
			 getLotTableValue();
			  	function getLotTableValue(){
			  	var viewData = {};
					viewData.EntityName = "LotLossGain";
					viewData.Condition = {};
					
					viewData.Projection = {LotNumber:true,OperationName:true,UserName:true,ContextKey:{ContextId:true},Loss:true,Gain:true,ReasonCodeName:true,AdjustmentDate:true,CurrentQuantity:true,OriginalQuantity:true};
					
					lotTableModel = new sap.ui.model.json.JSONModel();
			  $
					 .ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",

						success : function(data) {
						
							console.log("Tabledata--",data);
							lotTableModel.setData({lotTableValues: data});
							lotTable.setModel(lotTableModel);
							lotTable.bindAggregation("items", { path: "/lotTableValues", template : LotLossGainTemplate});
							//lotTable.bindRows("/lotTableValues");           
									
			                
						},
						error : function(response) {
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								console.log(JSON
												.stringify(response.responseText));
							else
								console.log("Invalid Service Name");
						},

					});
			    
			  	}
	   
	    return vbox;
	
		}
	
  
	}
});

























