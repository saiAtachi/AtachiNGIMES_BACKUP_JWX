
var ValidationRegex = {
			    		ATA_208_INTEGER_FLOAT :  /^((\d+$)|(\d{1,10}\.(?=\d{1,5})))/,	
			    };

sap.ui.jsview("app.view.LotSplit", {

	getControllerName : function() {
		return "app.view.LotSplit";
	},
	createContent : function(oController) {
	    Lotflag =false;		
		var	Ancestor_Value=null;
		var	ChildLotNumber_Value=null;
		var rPage = new sap.m.Page({
		
			title:"LotSplit ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
			showNavButton : true,
			navButtonTap : function() {
				 if(saveLaunchPad!="" ){
						app.to("launchPad");
					}
					else{
					app.to("screenSelection");
					}
			},
			content : getControls()
		}).addStyleClass("BackgroundStyle");

		return rPage;
		function getControls() {
			var vbox = new sap.m.VBox({
				
				items : [

					   
						lotSplitLabel = new sap.m.Text({text:"Lot Number:"}).addStyleClass("label1"),
						lotSplitTF	= new sap.m.SearchField({width:'250px',placeholder:"Enter Lot Number",
						liveChange:function(){
							clearallFields();
						    onSearch(lotSplitTF.getValue());
}				
						}),
						plannedqtyLabel = new sap.m.Text({text:"Planned Quantiy:"}).addStyleClass("label1"),
						plannedqtyTF	= new sap.m.Input({width:'250px'
						}),
						remainingQtyLabel = new sap.m.Text({text:"Remaining Quantity:"}).addStyleClass("label1"),
						remainingQtyTF	= new sap.m.Input({width:'250px'
						}),
						equalSplitLabel  = new sap.m.Text({text:"Equal Split:"}).addStyleClass("label1"),
						equalSplitCB     = new sap.m.CheckBox({select: CheckboxClick
							}),	
						noOfChildLabel = new sap.m.Text({text:"No of Child:"}).addStyleClass("label1"),
						noOfChildTF	= new sap.m.Input({width:'250px'
						}),						
						childQtyLabel = new sap.m.Text({text:"Child Qty:"}).addStyleClass("label1"),
						childQtyTF	= new sap.m.Input({width:'250px'
						}),	
						onScroll = new sap.m.ScrollContainer({
				        	vertical: true,
				        	width : '200px',
				        	height : '150px',
				        	content : [

										lotSplitList = new sap.m.List({
											   height : "150px",
											   width: "200px",
											   mode: sap.m.ListMode.MultiSelect,
											   inset : false,
											   showNoData: true,
											   includeItemInSelection: true
										})

				        	           ]



				        }),splitLotButton = new sap.m.Button({text: 'Lot Split', 
		                        type: sap.m.ButtonType.Accept
		                        ,press: splitQuantity
		                      }).addStyleClass("buttonStyle"),
		                       fromWorkflowLabel = new sap.m.Text({text:"WorkFlowName:"}).addStyleClass("label1"),
		                       fromWorkflowDB	= new sap.m.Select({width:'250px'
								}),	
								fromWorkflowStepLabel = new sap.m.Text({text:"WorkflowStep Name :"}).addStyleClass("label1"),
								fromWorkflowStepDB	= new sap.m.Select({width:'250px'
								}),toProductionButton = new sap.m.Button({text: 'Assign_To_Inherit', 
				                        type: sap.m.ButtonType.Accept
				                        ,press: updatetheWorkflow
				                      }).addStyleClass("buttonStyle"),
		                  	
				                      
				                      panel =   new sap.m.Panel({
				                             //headerText: "Standard Transactions",
				                             content: [
				                      
		                lotSplitContentDataTable = new sap.m.Table({
			      				    growing : true,
			      				    growingThreshold: 3,
			      				  width : "1000px",
			      				    inset : false,
			      				    mode: "SingleSelectLeft",
			      				    showUnread : true,
			      				    growingScrollToLoad : false,
			      				    selectionChange:function(oEvent) {
			      				    	    toProductionButton.setEnabled(true);
			      						    fromWorkflowDB.setEnabled(true);
			      						    fromWorkflowStepDB.setEnabled(true);
			      						 	
			      						    var oSelectedItem = oEvent.getParameter("listItem");			      						
				      						Ancestor_Value = oSelectedItem.getBindingContext().getProperty("Ancestor");
				      						ChildLotNumber_Value = oSelectedItem.getBindingContext().getProperty("ChildLotNumber");
			      						    viewData = {};
			      							viewData.EntityName = "Workflow";
			      							viewData.Projection = {
			      								WorkflowName : true
			      							};
			      							viewData.OrderBy = [ {
			      								ColumnName : "WorkflowName",
			      								Desc : false
			      							}];
			      							$
			      									.ajax({
			      										type : "POST",
			      										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

			      										contentType : "application/json",
			      										data : JSON.stringify(viewData),
			      										dataType : "json",
			      										success : function(data) {/*
			      											var workflowNameModel = new sap.ui.model.json.JSONModel();
			      											var workflowNameTemplate = new sap.ui.core.ListItem({text : "{WorkflowNamePath>WorkflowName}"
			      													});
			      											workflowNameModel.setData({WorkflowNamePathRows : data});
			      											sap.ui.getCore().setModel(workflowNameModel,"WorkflowNamePath");
			      											fromWorkflowDB.bindItems("WorkflowNamePath>/WorkflowNamePathRows",workflowNameTemplate);*/	
			      											
			      											var workflowModel = new sap.ui.model.json.JSONModel();
			      											var workflowTemplate = new sap.ui.core.ListItem({text : "{WorkflowFromPath>WorkflowName}"});
			      											workflowModel.setData({WorkflowPathRows : data});
			      											sap.ui.getCore().setModel(workflowModel,"WorkflowFromPath");
			      											fromWorkflowDB.bindItems("WorkflowFromPath>/WorkflowPathRows",workflowTemplate);
			      											if (data != null && data.length > 0) {
			      												fromWorkflowDB.setValue(data[0].WorkflowName);
			      												try {
			      													fromWorkflowDB.fireChange(fromWorkflowDB.getValue());
			      												} catch (e) {
			      													console.log("from", e);
			      												}

			      											}

			      										},
			      									});

			      				    	
			      				    }
			      				    })     ], width: screen.width+"px"}), 
			      				    scroll = new sap.m.ScrollContainer({
	      				 				  
		                            	 width : screen.width+"px",
		                                 horizontal : true,
		                                 vertical : true,
		                                 		                            	 
	      				 					  
	      				 					}),
	      				 					scroll.addContent(lotSplitContentDataTable), 
						],
				justifyContent : sap.m.FlexJustifyContent.Start,
				alignItems : sap.m.FlexAlignItems.Center
			});
			
			fromWorkflowDB.attachChange(function() {
				var workFlowNameValue = this.getSelectedItem().getText();
				viewData = {};
				viewData.EntityName = "WorkflowStep";
				viewData.Condition = [ {
					ColumnName : "WorkflowNameParam.WorkflowName",
					Value : workFlowNameValue} ];
				viewData.Projection = {SourceName : true};
				$.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
							contentType : "application/json",
							data : JSON.stringify(viewData),
							dataType : "json",
							success : function(data) 
							{									
								var workflowStepModel = new sap.ui.model.json.JSONModel();
								var workflowStepTemplate = new sap.ui.core.ListItem({text : "{WorkflowStepFromPath>SourceName}"});
								workflowStepModel.setData({WorkflowStepPathRows : data});
								sap.ui.getCore().setModel(workflowStepModel,"WorkflowStepFromPath");
								fromWorkflowStepDB.bindItems("WorkflowStepFromPath>/WorkflowStepPathRows",workflowStepTemplate);
		                    },
						});
			});
			
				  lotSplitList.setVisible(false);
		          remainingQtyTF.setEnabled(false);			     
			      plannedqtyTF.setEnabled(false);
			      noOfChildTF.setEnabled(false);
			      function CheckboxClick(event) 
			      {
			    	  var data = {};
			    	  var attrName = event.getSource().getText();
			    	  var value = event.getSource().getSelected();
			          if(value==true)
			          {
			        	    noOfChildTF.setEnabled(true);
							childQtyTF.setEnabled(false);
			        	    childQtyTF.setValueState(sap.ui.core.ValueState.Success);			          
			        		noOfChildTF.setValue("");
							childQtyTF.setValue("");
							
							//lotSplitList.setEditable(false);
							console.log("1",lotSplitList.getItems());
							console.log("2",lotSplitList.getItems().length);
							console.log("3",lotSplitList.getItems()[0]);
							lotSplitList.selectAll();/*
							for(var i=0;i<lotSplitList.getItems().length;i++)
								lotSplitList.setSelectedItem(lotSplitList.getItems()[i],true);*/
			          }else
			        	{
			        	    noOfChildTF.setEnabled(false);
							childQtyTF.setEnabled(true);
			        	    noOfChildTF.setValueState(sap.ui.core.ValueState.Success);		
			        	    noOfChildTF.setValue("");
							childQtyTF.setValue("");
							
							//lotSplitList.();	
							console.log("1",lotSplitList.getItems());
							console.log("2",lotSplitList.getItems().length);
							console.log("3",lotSplitList.getItems()[0]);
							//lotSplitList.setEditable(true);
							lotSplitList.removeSelections(true);/*
							for(var i=0;i<lotSplitList.getItems().length;i++)
								lotSplitList.setSelectedItem(lotSplitList.getItems()[i],false);*/
			        	}			    	  
			    	}
			      lotSplitContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "UnitNumber"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      })); 
			      
			      lotSplitContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "ChildLotNumber"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      })); 
			      
			      lotSplitContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "MergedWithParent"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      }));
			      
			      lotSplitContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "LotQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      })); 
			 
			      lotSplitContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Ancestor"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      })); 			 
		    	
			      
			      lotSplitTemplate = new sap.m.ColumnListItem({
			    		type : "Navigation",
			    		unread : false,
			    		vAlign : "Middle",
			    		cells : [
			    		         new sap.m.Text({
			    		        	 text : "{UnitKey/UnitNumber}",
			    		        	 wrapping : false
			    		         }),
			    		         new sap.m.Text({
			    		        	 text: "{ChildLotNumber}",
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
			    		         })
			    		         ]
			    	});
			      function clearallFields()
			      {
			    	  equalSplitCB.setSelected(false);
			    	  plannedqtyTF.setValue("");						
			    	  remainingQtyTF.setValue("");
			    	  noOfChildTF.setValue("");						
			    	  childQtyTF.setValue("");	
			    	  lotSplitList.removeAllItems();
			    	  lotSplitList.removeSelections(true);
			    	  toProductionButton.setEnabled(false);
				  	  fromWorkflowDB.setEnabled(false);
				  	  fromWorkflowStepDB.setEnabled(false);
			    	  
			      }
			      
			  		toProductionButton.setEnabled(false);
			  		fromWorkflowDB.setEnabled(false);
					fromWorkflowStepDB.setEnabled(false);
				
			      function updatetheWorkflow()
			      {
			    	  var workFlow       = fromWorkflowDB.getSelectedItem().getText();	
			    	  var workFlowStep   = fromWorkflowStepDB.getSelectedItem().getText();		  
			    	   var viewData = {};
			    		 viewData.workFlow       = workFlow;
			    		 viewData.workFlowStep   = workFlowStep;
			    		 //viewData.Ancestor_Value = Ancestor_Value;
			    		 viewData.ChildLotNumber_Value = ChildLotNumber_Value;
			    		 if(workFlowStep!=null&&workFlowStep!='')
			    		 {
			    			 if(ChildLotNumber_Value==null||ChildLotNumber_Value=='')
			     			    {
			    				 sap.m.MessageToast.show("Please Select the Row to Inherit");
			     			    }else{
			    				$.ajax({
			    								type : "POST",
			    								url : "/AtachiNGIMES/xsds/shopfloor/CreateforInheritWorkflow.xsjs",

			    								contentType : "application/json",
			    								data : JSON.stringify(viewData),
			    								dataType : "json"
			    								,success : function(data) 
			    								{

			    									sap.m.MessageToast.show(data);
			    									toProductionButton.setEnabled(false);
			    									fromWorkflowDB.setEnabled(false);
			    									fromWorkflowStepDB.setEnabled(false);
			    									
			    								},error : function(response) {
			    									sap.m.MessageToast.show("Request Failed==>",response);
			    									if (response.responseText.indexOf('<html>') == -1)
			    										sap.m.MessageToast.show(JSON.stringify(response.responseText));
			    									else
			    										sap.m.MessageToast.show("Invalid Service Name");
			    								
			    					           }
			    							});}

			    		}else{
			    			sap.m.MessageToast.show("Please Select Work Flow Step");
			    		}
			      }
			      function onSearch(unitNumber){
			 	             var viewDataUnit = {};
			 		         viewDataUnit.EntityName = "RuntimeUnitStatus";
						     if(unitNumber!=null)
						      viewDataUnit.Match      = {SelfProcessingAllowed:'FALSE',ProcessedAs:unitNumber};
						     viewDataUnit.Projection = {UnitKey:{UnitKey:true,OrderItemObj:{Quantity:true},UnitNumber:true}};
					        $.ajax({
			 				type : "POST",
			 				url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
			 				contentType : "application/json",
			 				data : JSON.stringify(viewDataUnit),dataType : "json",
			 			success : function(unitDatavalueUnitSelf) 
			 			{      
			 				if(unitDatavalueUnitSelf.length>0)
							{
			 					    plannedqtyTF.setValue(unitDatavalueUnitSelf[0].UnitKey.OrderItemObj.Quantity);
			 					    var viewDataUnitSerialized ={};
								    viewDataUnitSerialized.EntityName = "LotSerializationStatus";
							        viewDataUnitSerialized.Match      = {Ancient:unitNumber};
							        viewDataUnitSerialized.Projection = {UnitKey:{UnitKey:true},LotNumber:true};
								    $.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
									contentType : "application/json",
									data : JSON.stringify(viewDataUnitSerialized),dataType : "json",
									success : function(unitDatavalueUnitSerialized) 
									{
										if(unitDatavalueUnitSerialized.length>0)
										{
											lotsvalueData(unitNumber);								
											for(var index=0;index<unitDatavalueUnitSerialized.length;index++)
			                                {   
													var SerializedLotNumber = unitDatavalueUnitSerialized[index].UnitKey.UnitKey;
													if(unitDatavalueUnitSelf.length>0){
													    for(var index1=0;index1<unitDatavalueUnitSelf.length;index1++)
													    { 
													    	if(unitDatavalueUnitSelf[index1].UnitKey.UnitKey == SerializedLotNumber)
														    unitDatavalueUnitSelf.splice(index1, 1);
													    }
													}
												    
			                                }
											
											 for(var i=0;i<unitDatavalueUnitSelf.length;i++)
												  lotSplitList.addItem(new sap.m.StandardListItem({
													title : unitDatavalueUnitSelf[i].UnitKey.UnitNumber
												}));
										}
										else
										{
										  lotsvalueData(unitNumber);
										  for(var i=0;i<unitDatavalueUnitSelf.length;i++)
											  lotSplitList.addItem(new sap.m.StandardListItem({
												title : unitDatavalueUnitSelf[i].UnitKey.UnitNumber
											}));				
									   }
										
										
								},error : function(response) {
									sap.m.MessageToast.show("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										sap.m.MessageToast.show(JSON.stringify(response.responseText));
									else
										sap.m.MessageToast.show("Invalid Service Name");
								
					            }
						        });
							     Lotflag = true;
							     lotSplitList.setVisible(true);								 
						    
							}else{
								 Lotflag = false;
								 lotSplitList.setVisible(false);
								 var viewDataUnit = {};					
								 if(unitNumber.split("_").length>1)
									 {   
									     lotsvalueData(unitNumber);
									 }else{
										 lotsvalueData(unitNumber);
										     viewDataUnit.EntityName = "RuntimeUnitStatus";
										 if(unitNumber!=null)
											 viewDataUnit.Match      = {UnitKey:{UnitNumber:unitNumber}};
								         	 viewDataUnit.Projection = {UnitKey:{OrderItemObj:{Quantity:true}}};
								      $.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(viewDataUnit),dataType : "json",
									success : function(unitDatavalueUnit) 
									{   
										if(unitDatavalueUnit!=null&&unitDatavalueUnit!=''&&unitDatavalueUnit!=undefined){
									    plannedqtyTF.setValue(unitDatavalueUnit[0].UnitKey.OrderItemObj.Quantity);
								        lotsvalueData(unitNumber);
								        }
										else
										 sap.m.MessageToast.show("Unit Number Not Found");
									},error : function(response) {
										 sap.m.MessageToast.show("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											sap.m.MessageToast.show(JSON.stringify(response.responseText));
										else
											sap.m.MessageToast.show("Invalid Service Name");
									
						           }
								
								});
									 }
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
			      

			  	function lotsvalueData(unitNumber)
			      {		
			  		
			  		 		 var lotModel = new sap.ui.model.json.JSONModel();			  		
			  		   		 var viewData = {};
			  				 viewData.EntityName = "LotContents";
			  				 if(unitNumber!=null)
			  					 if(unitNumber.split("_").length>1)
			  				         viewData.Match      = {UnitKey : {UnitNumber : unitNumber},MergedWithParent:'FALSE'};
			  					 else 
			  						 viewData.Match      = {Ancestor : unitNumber,MergedWithParent:'FALSE'};
			  				 viewData.Projection = {UnitKey:{UnitNumber:true,OrderItemObj:{Quantity:true}},ChildLotNumber:true, ChildSequence:true,SplitLevel:true,MergedWithParent:true,LotQuantity:true,Ancestor:true,SplitAtOperation:true,
			  						 MergedAtOperation:true,EqualSplit:true};
			  		  		 $.ajax({
			  				type : "POST",
			  				url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
			  				contentType : "application/json",
			  				data : JSON.stringify(viewData),dataType : "json",
			  				success : function(unitDatavalue) 
			  				{    
			  					console.log("unitDatavalue",unitDatavalue);
			  					if(unitDatavalue.length>0){						
			  					var remainingQty=0;
			  					if(unitNumber.split("_").length>1){
			  						plannedqtyTF.setValue(unitDatavalue[0].UnitKey.OrderItemObj.Quantity);
			  					    for(var i=0;i<unitDatavalue.length;i++)
			  						   remainingQty = parseFloat(remainingQty)+parseFloat(unitDatavalue[i].LotQuantity);
			  					    
			  					}
			  					else{
			  						remainingQty=plannedqtyTF.getValue();
			  						for(var i=0;i<unitDatavalue.length;i++)
			  						{
			  					         remainingQty = parseFloat(remainingQty)-parseFloat(unitDatavalue[i].LotQuantity);
			  						}
			  					}
			  					remainingQtyTF.setValue(remainingQty);			  					
			  					lotModel.setData({contextRows: unitDatavalue});
			  					lotSplitContentDataTable.setModel(lotModel);
			      				lotSplitContentDataTable.bindAggregation("items", { path: "/contextRows", template : lotSplitTemplate});
			      				}else{
			  						
			  						 var viewData={};
			  				    	 viewData.EntityName   =  "RuntimeUnitStatus";
			  						 viewData.Match        = {UnitKey:{UnitNumber :unitNumber},Status:"UNIT_STARTED"};
			  						 viewData.Projection   = {QtyStarted:true,QtyCreated:true};
			  				  		 $.ajax({
			  								type : "POST",
			  								url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
			  								contentType : "application/json",
			  								data : JSON.stringify(viewData),dataType : "json",
			  							success : function(unitDatavalue) 
			  							{            		
			  								if(unitDatavalue==null||unitDatavalue==''){
			  									sap.m.MessageToast.show("Lot Not Yet Started On Operation"+CONTEXT_OBJECT.OperationName);
			  								}else{			  									
			  									remainingQtyTF.setValue(unitDatavalue[0].QtyStarted);
			  									if(unitNumber.split("_").length>1)
			  										   sap.m.MessageToast.show("Please Enter the Valid Lot Number");
			  										else
			  											sap.m.MessageToast.show("No Lot Found, You Can Split");
			  									
			  								}
			  							},error : function(response) {
			  								sap.m.MessageToast.show("Request Failed==>",response);
			  								if (response.responseText.indexOf('<html>') == -1)
			  									sap.m.MessageToast.show(JSON.stringify(response.responseText));
			  								else
			  									sap.m.MessageToast.show("Invalid Service Name");
			  							
			  				           }
			  						
			  						});		
			  						//remainingQtyTF.setValue(plannedqtyTF.getValue());
			  						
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
			  	
			  	
			  	function inputField()
			  	{
			  		
			  		if(lotSplitTF.getValue()=='')
			  		{
			  			//lotSplitTF.setValueState(sap.ui.core.ValueState.Error);
			  			sap.m.MessageToast.show("Please enter Lot Number !");
			  		 	return false;
			  		}
			  		else if(equalSplitCB.getSelected())
			  		{
			  			if(noOfChildTF.getValue()==''||noOfChildTF.getValue()<=0){
			  				noOfChildTF.setValueState(sap.ui.core.ValueState.Error);
			  				sap.m.MessageToast.show("ERROR--No Of Child is Empty OR Zero or Negative value not allowed");
			  				return false;
			  			}	

			  			else if(parseFloat(remainingQtyTF.getValue())<=0)	
			  			{				
			  				remainingQtyTF.setValueState(sap.ui.core.ValueState.Error);
			  				sap.m.MessageToast.show("ERROR--Remaining Qty Not Be a Less than are equal to Zero");
			  				return false;		
			  			}
			  			else if(Lotflag==true)
						{	
							if((remainingQtyTF.getValue()%noOfChildTF.getValue())!=0)
							{
								sap.m.MessageToast.show("ERROR","Child Qtys","Equal Split Cannot Allowed On Entered Child Qty");
								  return false;	
							}
							else if(parseInt(remainingQtyTF.getValue())!=lotSplitList.getSelectedItems().length)
							{
								  sap.m.MessageToast.show("ERROR","Equal Split","Selected ListBox Must Equal to Remaining Qty");
								  return false;	
							}
						}
			  			else	{
			  				noOfChildTF.setValueState(sap.ui.core.ValueState.Success);
			  				//noOfChildTF.setValueState(sap.ui.core.ValueState.Error);
			  			}			
			  				
			  		}
			  		else if(!equalSplitCB.getSelected())
			  		{
			  			if(childQtyTF.getValue()==''||parseFloat(childQtyTF.getValue())<=0){
			  			childQtyTF.setValueState(sap.ui.core.ValueState.Error);
			  			sap.m.MessageToast.show("ERROR--child Quantity is Allowed Either Float Or Integer");
			  			console.log("in1");
			  			return false;
			  			}
			  			/*else if(!equalSplitCB.getSelected())
				  		{
				  			if(noOfChildTF.getValue()==''||parseFloat(noOfChildTF.getValue())==0){
				  				noOfChildTF.setValueState(sap.ui.core.ValueState.Error);
				  			sap.m.MessageToast.show("ERROR--No of child Quantity is Allowed Either Float Or Integer");
				  			console.log("in1");
				  			return false;
				  			}*/
				  		
			  			else if(parseFloat(remainingQtyTF.getValue())<=0)	
			  			{				
			  				remainingQtyTF.setValueState(sap.ui.core.ValueState.Error);
			  				sap.m.MessageToast.show("ERROR--Remaining Qty Not Be a Less than are equal to Zero");
			  				return false;		
			  			}
			  			else if(parseFloat(remainingQtyTF.getValue())<=parseFloat(childQtyTF.getValue())){
			  				console.log("in");
			  				childQtyTF.setValueState(sap.ui.core.ValueState.Error);
			  				sap.m.MessageToast.show("ERROR--Child Qty Less than Remaining Qty");
			  				return false;				
			  			}
			  			else if(Lotflag==true)
						{
							if(lotSplitList.getSelectedItems().length!=parseInt(childQtyTF.getValue())){
							  //noOfChildTF.setValueState(sap.ui.core.ValueState.Error);
							 sap.m.MessageToast.show("ERROR","Child Qtys","Child Qty Should Always Equal to Selected ListItems");
							  return false;	
							}
						}
			  			else				
			  				childQtyTF.setValueState(sap.ui.core.ValueState.Success);				
			  			
			  		
			  			
			  		return true;
			  	}
			  	}
			  	 function splitQuantity()
			  	 {	 
			  		 var selectedListvalues=lotSplitList.getSelectedItems();
					// console.log(+"hi,,"+selectedListvalues);
						 //for(var j=0;j<selectedListvalues.length;j++)
							// console.log(+"hi,,"+selectedListvalues[j].getTitle());
			  		    if(inputField())
			  		    {    var viewData={};
			  		         var SplitLevel      =	lotSplitTF.getValue().split("_");
			  		    	 viewData.EntityName =  "RuntimeUnitStatus";
			  				 viewData.Match      = {UnitKey:{UnitNumber : lotSplitTF.getValue()},Status:"UNIT_STARTED"};
			  				 viewData.Projection = {UnitKey:{UnitKey:true,UnitNumber:true,PartKey:{UOM:true}}};
			  		  		 $.ajax({
			  						type : "POST",
			  						url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
			  						contentType : "application/json",
			  						data : JSON.stringify(viewData),dataType : "json",
			  					success : function(unitDatavalue) 
			  					{            		
			  						if(unitDatavalue==null||unitDatavalue==''){
			  							sap.m.MessageToast.show("Lot Not Yet Started On Operation"+CONTEXT_OBJECT.OperationName);
			  						}else{
			  							if(unitDatavalue[0].UnitKey.PartKey.UOM!="EACH")
			  							{
			  							var lotsData = {};
			                          	var createJSONData={};
			  							if(equalSplitCB.getSelected())
			  							{
			  								lotsData.equalSplit = true;
			  								lotsData.childQty   = noOfChildTF.getValue();
			  							}else
			  							{
			  								lotsData.equalSplit = false;
			  								lotsData.childQty   = childQtyTF.getValue();
			  							}
			  							lotsData.OperationName       		=  CONTEXT_OBJECT.OperationName;  
			  							lotsData.ContextId		       		=  CONTEXT_OBJECT.ContextId;
			  							lotsData.UnitKey            	    =  unitDatavalue[0].UnitKey.UnitKey;  
			  							lotsData.UnitNumber            	    =  unitDatavalue[0].UnitKey.UnitNumber;
			  							lotsData.PlannedQty            	    =  remainingQtyTF.getValue();
			  							lotsData.SplitLevel                 =  SplitLevel.length;
			  							//lotsData.WorkflowName               =  unitDatavalue[0].UnitKey.PartKey.SpecificationName.WorkFlowName.WorkflowName;
			  							if(SplitLevel.length<3){
			  								var listValues     =  [];
			  								lotsData.Lotflag                       =  Lotflag;
			  								if(Lotflag==true)
			  								{
			  										 var selectedListvalues=lotSplitList.getSelectedItems();
			  										 for(var j=0;j<selectedListvalues.length;j++)
			  											 listValues[listValues.length]   =  selectedListvalues[j].getTitle();
			  											 lotsData.UnitList               =  listValues;
			  										 
			  								}
			                          	createJSONData.JSONEntityData  		=  lotsData;
			                       		$.ajax({
			                       		type : "POST",
			                       		url : "/AtachiNGIMES/xsds/shopfloor/LotSplits.xsjs",
			                       		contentType : "application/json",
			                       		data : JSON.stringify(createJSONData),
			                       		dataType : "json",
			                       		success : function(data) 
			                       		{
			                       			sap.m.MessageToast.show(data);   			          			    	    
			                       			//lotsvalueData(lotSplitTF.getValue());
			                       			clearallFields();
			                       			onSearch(lotSplitTF.getValue());					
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
			  							else
			  								sap.m.MessageToast.show("You Cannot Split More Than Two Child Per Lot");
			  								}
			  							else
			  								sap.m.MessageToast.show("Quantity Cannot splitted with on UOM:"+unitDatavalue[0].PartKey.UOM);
			  						}
			  					},error : function(response) {
			  						sap.m.MessageToast.show("Request Failed==>",response);
			  						if (response.responseText.indexOf('<html>') == -1)
			  							sap.m.MessageToast.show(JSON.stringify(response.responseText));
			  						else
			  							sap.m.MessageToast.show("Invalid Service Name");
			  					
			  		           }
			  				
			  				});						
			  			}}
			    
			return vbox;

		}
		
	}
	

});
