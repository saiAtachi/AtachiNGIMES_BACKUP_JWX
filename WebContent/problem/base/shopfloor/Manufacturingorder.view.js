sap.ui
        .jsview(
                "problem.base.shopfloor.Manufacturingorder",
                {
                    getControllerName: function() {
                      return "problem.base.shopfloor.Manufacturingorder";
                    },
                    createContent: function(oController) {

                 
                    	
                      var workOrderTF = new sap.ui.commons.TextField({
              			tooltip : "Enter OrderNumber",
        				editable: true
        		});
                      
                     var serverResponse = new sap.ui.commons.TextView();
                      
                      
                      var ServerResponse = new sap.ui.commons.TextView({

    						design : sap.ui.commons.TextViewDesign.H5
    					});
                    		
                      var workOrderTFLabel = new sap.ui.commons.Label(
                              {text: "Order Number :"});
                    
                     var orderItemModel = new sap.ui.model.json.JSONModel();
                     var  manufacturingOrderTableModel = new sap.ui.model.json.JSONModel();
                     var orderModel = new sap.ui.model.json.JSONModel();
                   
                   
                     // this function is use to get order details.
                      var searchHistoryButton = new sap.ui.commons.Button({
                    	  
                        text: "Get Orders",
                        style : sap.ui.commons.ButtonStyle.Accept,
                        press: function() {
                    	  
                    		//selectedunitNumber = parseInt(unitNumberTF.getValue());
                    		selectedorderNumber = workOrderTF.getValue();
							console.log("selectedorderNumber-" + selectedorderNumber);
							if(selectedorderNumber!=""){
							var viewFilterData = {};
						//	viewFilterData.Projection = {OrderItemObj:{OrderKey:{OrderNumber:true}}};
							viewFilterData.EntityName = "Orders";
							viewFilterData.Condition = [ {ColumnName : "OrderNumber",Value : selectedorderNumber
							} ];
							
							$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

										contentType : "application/json",
										data : JSON.stringify(viewFilterData),
										dataType : "json",

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
											if (data != null
													&& data.length > 0) {
											//workOrderTF.setValue(" ");
											orderModel.setData({orderValues: data});
											
											sap.ui.getCore().setModel(orderModel,
                                            "orderModelData");
											var OrderKeyValue = data[0].OrderKey;
											console.log("OrderKey",OrderKeyValue);
																					
											
											var viewFilterData = {};
											viewFilterData.Projection = {Status:true,QtyCreated:true,CurrentOperationName:true,Transactions:{ProductionLine:true},UnitKey:{UnitKey:true,UnitNumber:true,OrderItemObj:{OrderKey:{OrderNumber:true,ERPOrderNumber:true,PlannedCompletionDate:true,DeliveryDate:true,CustomerKey:{CustomerName:true}}}}};
											viewFilterData.EntityName = "RuntimeUnitStatus";
											viewFilterData.Match =  {UnitKey:{OrderItemObj:{OrderKey:{OrderKey: OrderKeyValue}} }};
											
										$.ajax({
														type : "POST",
														url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

														contentType : "application/json",
														data : JSON.stringify(viewFilterData),
														dataType : "json",

														beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
															console.log("data",data);
															
															  
															orderItemModel.setData(data[0]);
															
							                                    sap.ui.getCore().setModel(orderItemModel,
							                                            "orderModel");
															
															manufacturingOrderTableModel.setData({manufacturingTableValues: data});
															workorderDataTable.setModel(manufacturingOrderTableModel);
															workorderDataTable.bindRows("/manufacturingTableValues");
																
											
														}
													
											});
											serverResponseTV.setText("");
											
										}	else {
											serverResponseTV.setText("Invalid Order Number");
											orderNumberTV.setText("");
											plannedCompletionDateTV.setText("");
											deliveryDateTV.setText("");
											workorderDataTable.bindRows("");
											
								}
										},
										error : function(response) {
											console.log("Request Failed==>",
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
						
							}else{
								serverResponseTV.setText("Please enter Order Number !");
								
							}
                      }});

                 
                      var orderNumberTV = new sap.ui.commons.TextView().bindProperty("text",
                      "orderModel>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
                            
                      var orderNumberTVLabel = new sap.ui.commons.Label(
                              {text: "OrderNumber :"});

                      var plannedCompletionDateTV = new sap.ui.commons.TextView().bindProperty("text",
                      "orderModel>/UnitKey/OrderItemObj/OrderKey/PlannedCompletionDate");
                             
                      var plannedCompletionDateTVLabel = new sap.ui.commons.Label(
                              {text: "Planned Completion Date :"});
                      var deliveryDateTV = new sap.ui.commons.TextView().bindProperty("text",
                      "orderModel>/UnitKey/OrderItemObj/OrderKey/DeliveryDate");
                     
                      var deliveryDateTVDateTVLabel = new sap.ui.commons.Label(
                      {text: "Delivery Date :"});

                    /*  var serverResponse = sap.ui.getCore().getElementById('serverResponseTV');
                      if(serverResponse == null){*/
                      var serverResponseTV = new sap.ui.commons.TextView({

                          design: sap.ui.commons.TextViewDesign.H5});
                    
                    //  }
                      
                      // creating table for order details.
                      var workorderDataTable = sap.ui.getCore().getElementById('workorderTable');
                      
                      if(workorderDataTable == null){
                        var workorderDataTable = new sap.ui.table.DataTable(
              				"workorderTable",
              			
              				{
              					visibleRowCount : 15,
              					selectionMode : sap.ui.table.SelectionMode.Single,title: "Manufacturing Order",
              					enableColumnReordering: true,
              					editable : true,
              				});
              		oControl = new sap.ui.commons.TextView().bindProperty(
              				"text", "UnitKey/UnitNumber");
              		workorderDataTable.addColumn(new sap.ui.table.Column({
              			label : new sap.ui.commons.Label({
              				text : "Unit Number "
              			}),
              			template : oControl,
              			sortProperty : "UnitKey/UnitNumbe",
              			filterProperty : "UnitKey/UnitNumbe"
              		}));

              		oControl = new sap.ui.commons.TextView().bindProperty(
              				"text", "Status");
              		workorderDataTable.addColumn(new sap.ui.table.Column({
              			label : new sap.ui.commons.Label({
              				text : "Unit Status "
              			}),
              			template : oControl,
              			sortProperty : "Status",
              			filterProperty : "Status"
              		}));
              		oControl = new sap.ui.commons.TextView().bindProperty(
              				"text", "QtyCreated");
              		workorderDataTable.addColumn(new sap.ui.table.Column({
              			label : new sap.ui.commons.Label({
              				text : "Unit Quantity "
              			}),
              			template : oControl,
              			sortProperty : "QtyCreated",
              			filterProperty : "QtyCreated"
              		}));
              		
              		oControl = new sap.ui.commons.TextView().bindProperty(
              				"text", "Transactions/ProductionLine");
              		workorderDataTable.addColumn(new sap.ui.table.Column({
              			label : new sap.ui.commons.Label({
              				text : "Production Name "
              			}),
              			template : oControl,
              			sortProperty : "Transactions/ProductionLine",
              			filterProperty : "Transactions/ProductionLine"
              		}));
              		
              		
              		oControl = new sap.ui.commons.TextView().bindProperty(
              				"text", "CurrentOperationName");
              		workorderDataTable.addColumn(new sap.ui.table.Column({
              			label : new sap.ui.commons.Label({
              				text : "Operation Name "
              			}),
              			template : oControl,
              			sortProperty : "CurrentOperationName",
              			filterProperty : "CurrentOperationName"
              		}));
              		
              		oControl = new sap.ui.commons.TextView().bindProperty(
              				"text", "ERPOrderNumber");
              		workorderDataTable.addColumn(new sap.ui.table.Column({
              			label : new sap.ui.commons.Label({
              				text : "ERPOrder Number "
              			}),
              			template : oControl,
              			sortProperty : "ERPOrderNumber",
              			filterProperty : "ERPOrderNumber"
              		}));
              		oControl = new sap.ui.commons.TextView().bindProperty(
              				"text", "CustomerName");
              		workorderDataTable.addColumn(new sap.ui.table.Column({
              			label : new sap.ui.commons.Label({
              				text : "Customer Name "
              			}),
              			template : oControl,
              			sortProperty : "CustomerName",
              			filterProperty : "CustomerName"
              		}));
              		
              		
              	
                      }
                      // creating layout for manufacturing order.
                    
                    	  clearallFields();
 						 function clearallFields()
 						 {		
 							 //unitNumberBtn.setEnabled(false);
 							 //unitNumberTF.setText("");
 							 orderNumberTV.setText("");
 							 deliveryDateTV.setText("");
 							 plannedCompletionDateTV.setText(""); 							
 							 serverResponseTV.setText(""); 							
 							 
 							 orderModel.setData("");
 							 sap.ui.getCore().setModel(orderModel,"orderModelData");
 							 orderItemModel.setData("");
 							 sap.ui.getCore().setModel(orderItemModel,"orderModel");
 							 
	 						 workorderDataTable.destroyNoData();
	 						 workorderDataTable.clearSelection();	
	 						 workorderDataTable.setModel(orderItemModel);
 						 }	

                    	      
                      
              		  var layout = new sap.ui.commons.layout.MatrixLayout({
                      layoutFixed: true,width: '1070px',columns: 8,
                      widths: ['100px', '160px', '160px', '160px', '100px',
                          '160px', '100px', '70px']});

                      layout.createRow(workOrderTFLabel, workOrderTF,searchHistoryButton,serverResponseTV);
                      layout.createRow(orderNumberTVLabel, orderNumberTV,plannedCompletionDateTVLabel,plannedCompletionDateTV,deliveryDateTVDateTVLabel,deliveryDateTV);

                      var workorderStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                      workorderStatusCellMLC.setColSpan(10);
                      workorderStatusCellMLC.addContent(workorderDataTable);
                      layout.createRow(workorderStatusCellMLC);

                      var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                      serverResponseMLC.setColSpan(10);
                      serverResponseMLC.addContent(ServerResponse);
                      layout.createRow(serverResponseMLC);
                      return layout;
                    }});