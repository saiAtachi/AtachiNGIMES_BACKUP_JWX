sap.ui.jsview("app.view.Genealogy", {
  getControllerName: function() {
    return "app.view.Genealogy";
  },
  createContent: function(oController) {  
	  var genealogyPage = new sap.m.Page({
			title:"Genealogy ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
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
	  genealogyPage.addStyleClass("scrollx");
		return genealogyPage;
		function getControls() {
			var vbox = new sap.m.VBox({
				items : [
						unitNumberLabel = new sap.m.Text({text:"Unit Number:"}).addStyleClass("label1"),
						unitNumberTF	= new sap.m.SearchField({width:'250px',placeholder:"Enter Unit Number",
						liveChange:function(){onChangeUnitNumber();}				
						}),
						  panel =   new sap.m.Panel({
	                            
	                          content: [
						consumedRecordsDataTable = new sap.m.Table({							
			      				    growing : true,
			      				    growingThreshold: 3,
			      				    inset : false,
			      				    width : "1300px",
			      				    mode: "SingleSelectLeft",
			      				    showUnread : true,
			      				    growingScrollToLoad : false,
			      				    selectionChange:function(oEvent) {
			      				    	//consumptionTable.setVisible(false);
			      				    	var oSelectedItem = oEvent.getParameter("listItem");			      						
			      				    	var PartType = oSelectedItem.getBindingContext().getProperty("ConsumedPart/PartType");
			      						var PartName = oSelectedItem.getBindingContext().getProperty("ConsumedPart/PartName");
			      						var bomItemName = oSelectedItem.getBindingContext().getProperty("BomItemKey/BomItemName");
			      						var UnitNumber = oSelectedItem.getBindingContext().getProperty("UnitKey/UnitNumber");		
			      						var PartSerial = oSelectedItem.getBindingContext().getProperty("PartSerial");
			      						if(PartType=="SUB-COMPONENT"||PartType=="SEMI-FINISHED")
			      						{	
			      						  consumptionTable.setVisible(true);
			      							
			      						  var viewData = {};
			      					      viewData.EntityName = "ConsumptionRecord";
			      					      viewData.Match      = {UnitKey : {UnitNumber : UnitNumber},UnitKey : {UnitNumber : PartSerial}};
			      					      viewData.Projection = {UnitKey:{UnitKey:true,UnitNumber:true},BomItemKey:{BomItemName:true},WorkflowKey:{WorkflowName:true},WorkFlowStep:true,Sequence:true,PlannedQty:true,ConsumedQty:true,ConsumedPart:{PartName:true,PartType:true,PartRevision:true},PartSerial:true};
			      					   	  $.ajax({
			      									type : "POST",
			      									url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
			      									contentType : "application/json",
			      									data : JSON.stringify(viewData),dataType : "json",
			      								success : function(unitDatavalue) 
			      								{   
			      									var conexpandModel = new sap.ui.model.json.JSONModel();
			      									conexpandModel.setData({contextRows: unitDatavalue});
			      									consumptionTable.setModel(conexpandModel);
			      				  				    consumptionTable.bindAggregation("items", { path: "/contextRows", template : genealogyTemplate});
			      									
			      					     		},error : function(response) {
			      					     			sap.m.MessageToast.show("Request Failed==>",response);
			      									if (response.responseText.indexOf('<html>') == -1)
			      										sap.m.MessageToast.show(JSON.stringify(response.responseText));
			      									else
			      										sap.m.MessageToast.show("Invalid Service Name");				
			      					            }
			      							});
			      						
			      						}
			      						else
			      							{
			      							consumptionTable.setVisible(false);
			      							}
			      				    }
			      						
			      				    })  ],
		                             width: screen.width+"px",
			                            
                          }),
                          scroll = new sap.m.ScrollContainer({
				 				  
                         	 width : screen.width+"px",
                              horizontal : true,
                              vertical : true,
                              		                            	 
				 					  
				 					}),
				 					scroll.addContent(consumedRecordsDataTable),
			      				  panel =   new sap.m.Panel({
			                            
			                          content: [
			      				        consumptionTable = new sap.m.Table({							
				      				    growing : true,
				      				    growingThreshold: 3,
				      				    width: "1300px",
				      				   // inset : false,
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
	      				 					scroll.addContent(consumptionTable),
						],
				justifyContent : sap.m.FlexJustifyContent.Start,
				alignItems : sap.m.FlexAlignItems.Center
			});
			
			
			      consumedRecordsDataTable.addStyleClass("scrollx");
			      
			      consumptionTable.setVisible(false);
		
			      //******************Sub Table***************//
			      
			      consumptionTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "UnitNumber"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      //demandPopin : true
				      })); 
				      
			      consumptionTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "BomItemName"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "60%",
				      //demandPopin : true
				      })); 
				      
				      consumptionTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "PartName"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      //demandPopin : true
				      }));
				      consumptionTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "PartType"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "40%",
					      //demandPopin : true
					      }));
				      
				      consumptionTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "PartSerial"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "50%",
				      //demandPopin : true
				      })); 
				      consumptionTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "WorkflowName"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "60%",
					      //demandPopin : true
					      })); 
				      consumptionTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "WorkFlowStep"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "60%",
					      //demandPopin : true
					      })); 
				      consumptionTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "Sequence"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "60%",
					      //demandPopin : true
					      })); 
				 
				      consumptionTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "PlannedQty"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "60%",
				      //demandPopin : true
				      })); 		
				      
				      consumptionTable.addColumn(new sap.m.Column({
					      header: new sap.m.Label({text: "ConsumedQty"}).addStyleClass("sapMListTbl sapMLabel"),
					      hAlign : "Left",
					      popinDisplay : "Inline",
					      minScreenWidth : "XXSmall",
					      width : "60%",
					      //demandPopin : true
					      }));
				
			      //****************Main Table********************//
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "UnitNumber"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "60%",
			      //demandPopin : true
			      })); 
			      
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "BomItemName"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "60%",
			      //demandPopin : true
			      })); 
			      
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "PartName"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      }));
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "PartType"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "40%",
				      //demandPopin : true
				      }));
			      
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "PartSerial"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "50%",
			      //demandPopin : true
			      })); 
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "WorkflowName"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "60%",
				      //demandPopin : true
				      })); 
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "WorkFlowStep"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "60%",
				      //demandPopin : true
				      })); 
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "Sequence"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "60%",
				      //demandPopin : true
				      })); 
			 
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "PlannedQty"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "60%",
			      //demandPopin : true
			      })); 		
			      
			      consumedRecordsDataTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "ConsumedQty"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "60%",
				      //demandPopin : true
				      }));
			      
			      genealogyTemplate = new sap.m.ColumnListItem({
			    		type : "Navigation",
			    		unread : false,
			    		vAlign : "Middle",
			    		cells : [
			    		         new sap.m.Text({
			    		        	 text : "{UnitKey/UnitNumber}",
			    		        	 wrapping : false
			    		         }),
			    		         new sap.m.Text({
			    		        	 text: "{BomItemKey/BomItemName}",
			    		        	 wrapping : false
			    		         }),
			    		         new sap.m.Text({
			    		        	 text: "{ConsumedPart/PartName}",
			    		        	 wrapping : false
			    		         }), 
			    		         new sap.m.Text({
			    		        	 text: "{ConsumedPart/PartType}",
			    		        	 wrapping : false
			    		         }), 
			    		        
			    		         new sap.m.Text({
			    		        	 text: "{PartSerial}",
			    		        	 wrapping : false
			    		         }), 
			    		         new sap.m.Text({
			    		        	 text: "{WorkflowKey/WorkflowName}",
			    		        	 wrapping : false
			    		         }), 
			    		         new sap.m.Text({
			    		        	 text: "{WorkFlowStep}",
			    		        	 wrapping : false
			    		         })
			    		         , 
			    		         new sap.m.Text({
			    		        	 text: "{Sequence}",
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
			      function clearFields()
			      {
					   //consumedRecordsDataTable.removeAllColumns();
			    	   //consumedRecordsDataTable.destroyColumns(); 
			    	   consumedRecordsDataTable.unbindAggregation();			    	  
			      }
			      function onChangeUnitNumber()
			  	{
			  		var unitNumber = unitNumberTF.getValue();
			  		if(unitNumber!=null&&unitNumber!=""){
			  		consumedData(unitNumber);
			  		}
			  		else
			  			{
			  			    sap.m.MessageToast.show("Please Enter the Valid Unit Number");
			  			}
			  	}
			  	 function consumedData(unitNumber)
			       {
			  		 var conModel = new sap.ui.model.json.JSONModel();
			  		 var viewData = {};
			  		 viewData.EntityName = "ConsumptionRecord";
			  		 if(unitNumber!=null)
			  		 viewData.Match      = {UnitKey : {UnitNumber : unitNumber}};
			  		 viewData.Projection = {UnitKey:{UnitKey:true,UnitNumber:true},BomItemKey:{BomItemName:true},WorkflowKey:{WorkflowName:true},WorkFlowStep:true,Sequence:true,PlannedQty:true,ConsumedQty:true,ConsumedPart:{PartName:true,PartType:true,PartRevision:true},PartSerial:true};
			     		 $.ajax({
			  				type : "POST",
			  				url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
			  				contentType : "application/json",
			  				data : JSON.stringify(viewData),dataType : "json",
			  			success : function(unitDatavalue) 
			  			{            		
			  				if(unitDatavalue==null||unitDatavalue=='')
			  				 {
			  					sap.m.MessageToast.show("No Data Found");
			  				 }else
			  				 {
			  					conModel.setData({contextRows: unitDatavalue});
			  					consumedRecordsDataTable.setModel(conModel);
			  					consumedRecordsDataTable.bindAggregation("items", { path: "/contextRows", template : genealogyTemplate});
		      			
			  				 }
			  			 
			  			},error : function(response) {
			  				console.log("Request Failed==>,"+response);
			  				if (response.responseText.indexOf('<html>') == -1)
			  					sap.m.MessageToast.show(JSON.stringify(response.responseText));
			  				else
			  					sap.m.MessageToast.show("Invalid Service Name");
			  			
			              }
			  		
			  		});

			       }
			  	 
			      
			     
			return vbox;

		}
  }});