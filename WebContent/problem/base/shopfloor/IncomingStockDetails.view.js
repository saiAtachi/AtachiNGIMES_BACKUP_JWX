sap.ui.jsview("problem.base.shopfloor.IncomingStockDetails",{
					getControllerName : function(){
						return "problem.base.shopfloor.IncomingStockDetails";
					},
					createContent : function(oController) 
					{
						var unitNumberLabel = null;
						var unitNumberTF = null;						
						var stockCols ={"cols" : [ {
								"ColumnName" : "Part Number",
								"BindingAttribute" : "PartNumber"
							}, {
								"ColumnName" : "Part Revision",
								"BindingAttribute" : "PartRevision"
							}, {
								"ColumnName" : "Actual Quantity",
								"BindingAttribute" : "ActualQuantity"
							}, {
								"ColumnName" : "ReceivedQuantity",
								"BindingAttribute" : "ReceivedQuantity"
							},{
								"ColumnName" : "AvailableQuantity",
								"BindingAttribute" : "ApprovedQuantity"
							},{
								"ColumnName" : "RejectedQuantity",
								"BindingAttribute" : "RejectedQuantity"
							}, {
								"ColumnName" : "LossQuantity",
								"BindingAttribute" : "LossQuantity"
							} ]
						};

						var layout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width : '1070px',
							/*widths : [ '120px', '210px', '120px', '210px',
									'140px', '190px' ]*/
						});
						unitNumberLabel = new sap.ui.commons.Label({
							text : "Part Number:"
						});						
						unitNumberTF = new sap.ui.commons.TextField({
						});						
						var stockMasterDataTable = new sap.ui.table.DataTable(
						{
							visibleRowCount : 20,
							selectionMode : sap.ui.table.SelectionMode.Single
						});
						//stockMasterDataTable.setWidth("100px");
						
						unitNumberBtn = new sap.ui.commons.Button({
							text : "Search",
							press : function() 
							{
								if (unitNumberTF.getValue() != null && unitNumberTF.getValue() != '') {
									serverResponse.setText("");
									loadMaterialMasterwithFilter(unitNumberTF.getValue());
								} else
									serverResponse.setText("Please Enter the Lot Number.");
							}
					    });
						
						refreshBtn = new sap.ui.commons.Button({
							text : "Refresh",
							press : function() {
								loadMaterialMaster();
							}
					    });
						var ServerResponse = new sap.ui.commons.TextView({
							design : sap.ui.commons.TextViewDesign.H5
						});
						
						
						var stockUserModel = new sap.ui.model.json.JSONModel();
						
						
						
						function loadMaterialMasterwithFilter(UnitNumber)
						{
							var viewData = {};
							viewData.EntityName = "MaterialMaster";
							viewData.Limit = 500;
							viewData.Cmd   = "Filter";
							viewData.PartNumber = UnitNumber;
							$.ajax({type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/IncomingStockDetails.xsjs",
										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(datavalue) {
											if(datavalue.length>0)
											{
												stockUserModel.setData({
												rows : datavalue,
												stockCols : stockCols
											});
											stockMasterDataTable
													.setModel(stockUserModel);
											stockMasterDataTable
													.bindAggregation(
															"columns",
															"/stockCols/cols",
															function(sId,
																	oContext) {
																var textTV = new sap.ui.commons.TextView();
																var bindString = oContext
																		.getProperty("BindingAttribute");
																return new sap.ui.table.Column(
																		sId,
																		{
																			label : "{ColumnName}",
																			template : textTV
																					.bindText(bindString),
																			sortProperty : bindString,
																			filterProperty : bindString
																		});
															});

											stockMasterDataTable
													.bindRows("/rows");
											}
											else
												{
												ServerResponse.setText("No Part Found, Please Enter the Right Part");
												}
										}

									});
						}	
						function loadMaterialMaster() 
						{
							var viewData = {};
							viewData.EntityName = "MaterialMaster";
							viewData.Limit = 500;
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/IncomingStockDetails.xsjs",
										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(datavalue) {
											console.log("datavalue", datavalue);
											stockUserModel.setData({
												rows : datavalue,
												stockCols : stockCols
											});
											stockMasterDataTable.setModel(stockUserModel);
											stockMasterDataTable.bindAggregation(
															"columns",
															"/stockCols/cols",
															function(sId,
																	oContext) {
																var textTV = new sap.ui.commons.TextView();
																var bindString = oContext
																		.getProperty("BindingAttribute");
																return new sap.ui.table.Column(
																		sId,
																		{
																			label : "{ColumnName}",
																			template : textTV
																					.bindText(bindString),
																			sortProperty : bindString,
																			filterProperty : bindString
																		});
															});

											stockMasterDataTable.bindRows("/rows");

										}

									});

						}

						loadMaterialMaster();
						
						layout.createRow(unitNumberLabel,unitNumberTF,unitNumberBtn,refreshBtn);
						serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(7);
						serverResponseMLC.addContent(ServerResponse);
						layout.createRow(serverResponseMLC);
						var panel = new sap.ui.commons.Panel();
						
						panel.setTitle(new sap.ui.core.Title({text : "Material Master Records"}));						
						panel.removeAllContent();
						panel.addContent(stockMasterDataTable);
						serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseDT.setColSpan(10);
						serverResponseDT.addContent(panel);
						layout.createRow(serverResponseDT);
						return layout;
					}

				});
