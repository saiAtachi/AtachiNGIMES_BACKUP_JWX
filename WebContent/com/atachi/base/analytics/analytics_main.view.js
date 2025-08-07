var xsOdataService = "";
var analyticsEntityType = null;
sap.ui
		.jsview(
				"com.atachi.base.analytics.analytics_main",
				{
					getControllerName : function() {
						return "com.atachi.base.analytics.analytics_main";
					},

					createContent : function(oController) {

						var protocol = '';
						var parts = (document.URL.substring()).split("://");
						if (parts.length == 2) {
							protocol = parts[0] + "://";
							rest = parts[1].split("/");
						} else {
							protocol = "";
							rest = parts[0].split("/");
						}

						xsOdataService = protocol + rest[0] + "/"+schemaPackName;

						var reportsTreeCell = new sap.ui.commons.layout.MatrixLayoutCell();
						var reportsTreeLayout = new sap.ui.layout.VerticalLayout(
								{
									width : "220px"
								});

						// Main Reports tree design and initialization
						var reportsTree = new sap.ui.commons.Tree({

						});
						reportsTree.setShowHeader(false);
						reportsTree.setWidth("215px");
						reportsTree.setShowHeaderIcons(true);
						reportsTree.setShowHorizontalScrollbar(false);
						reportsTree.destroyNodes();

						var reportsTreePanel = new sap.ui.commons.Panel();
						reportsTreePanel.setTitle(new sap.ui.core.Title({
							text : "Reports Objects"
						}));

						// create Tree Nodes
						var oNode1 = new sap.ui.commons.TreeNode("Defects", {
							text : "Defects",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode2 = new sap.ui.commons.TreeNode(
								"DefectDistribution", {
									text : "Defect Distribution",
									selected : "Defect Distribution",
									expanded : true
								});
						var oNode3 = new sap.ui.commons.TreeNode("WIP", {
							text : "Work In Progress",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode4 = new sap.ui.commons.TreeNode("Throughput",
								{
									text : "Throughput",
									selected : exploreNodeView,
									expanded : true
								});
						var oNode5 = new sap.ui.commons.TreeNode("SPC", {
							text : "Statistical Process Control",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode6 = new sap.ui.commons.TreeNode("Hold", {
							text : "Hold",
							expanded : true
						});
						
						var oNodeGoto = new sap.ui.commons.TreeNode("GotoOldVersion", {
							text : "Goto Old Version",
							selected : exploreNodeView,
							expanded : true
						});

						// Defects Sub Nodes
						var oNode7 = new sap.ui.commons.TreeNode("Defects1", {
							text : "Operator",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode8 = new sap.ui.commons.TreeNode("Defects2", {
							text : "Equipment",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode9 = new sap.ui.commons.TreeNode("Defects3", {
							text : "Operation",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode10 = new sap.ui.commons.TreeNode("Defects4", {
							text : "Production Line",
							selected : exploreNodeView,
							expanded : true
						});

						// Defect Distribution Sub Nodes
						var oNode11 = new sap.ui.commons.TreeNode("DD1", {
							text : "Per Operator",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode12 = new sap.ui.commons.TreeNode("DD2", {
							text : "Per Equipment",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode13 = new sap.ui.commons.TreeNode("DD3", {
							text : "Per Operation",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode14 = new sap.ui.commons.TreeNode("DD4", {
							text : "Per Production Line",
							selected : exploreNodeView,
							expanded : true
						});
						
						var oNode22 = new sap.ui.commons.TreeNode("DD7", {
							text : "Equipment Defects",
							selected : exploreNodeView,
							expanded : true
						});

						var oNode15 = new sap.ui.commons.TreeNode(
								"Average_Hold_Time", {
									text : "Average Hold Time",
									selected : exploreNodeView,
									expanded : true
								});
						var oNode16 = new sap.ui.commons.TreeNode(
								"Hold_Unit_Count", {
									text : "Hold Unit Count",
									selected : exploreNodeView,
									expanded : true
								});

						var oNode17 = new sap.ui.commons.TreeNode("DD5", {
							text : "Work In Progress",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode18 = new sap.ui.commons.TreeNode("DD6", {
							text : "How Am I Doing",
							selected : exploreNodeView,
							expanded : true
						});
						
						var oNode19 = new sap.ui.commons.TreeNode("FD", {
							text : "Flow Diagrams",
							selected : exploreNodeView,
							expanded : true
						});
						
						var oNode20 = new sap.ui.commons.TreeNode("FD1", {
							text : "Flow Model",
							selected : exploreNodeView,
							expanded : true
						});
						
						var oNode21 = new sap.ui.commons.TreeNode("BD1", {
							text : "Bubbles Model",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode22 = new sap.ui.commons.TreeNode("MUT", {
							text : "Mold Details",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode23 = new sap.ui.commons.TreeNode("MU", {
							text : "Mold Usage Time",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode24 = new sap.ui.commons.TreeNode("MRC", {
							text : "Mold Repair Count",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode25 = new sap.ui.commons.TreeNode("MEFS", {
							text : "Mold Most Expensive/Fragile Section",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode26 = new sap.ui.commons.TreeNode("SEN", {
							text : "Sensor Details",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode27 = new sap.ui.commons.TreeNode("PLS", {
							text : "PulseCounter Sensor",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode28 = new sap.ui.commons.TreeNode("ENS", {
							text : "Energy Sensor",
							selected : exploreNodeView,
							expanded : true
						});
						
						var oNode29 = new sap.ui.commons.TreeNode("HMS", {
							text : "Humidity Sensor",
							selected : exploreNodeView,
							expanded : true
						});
						var oNode30 = new sap.ui.commons.TreeNode("KPW", {
							text : "Kepware Data",
							selected : exploreNodeView,
							expanded : true
						});
						 

						// Adding Nodes of Defects
						oNode1.addNode(oNode7);
						oNode1.addNode(oNode8);
						oNode1.addNode(oNode9);
						oNode1.addNode(oNode10);

						// Adding Nodes of Defects Distribution
						oNode2.addNode(oNode11);
						oNode2.addNode(oNode12);
						oNode2.addNode(oNode13);
						oNode2.addNode(oNode14);
						oNode2.addNode(oNode22);
						// WIP Sub Node
						oNode3.addNode(oNode17);
						oNode3.addNode(oNode18);

						oNode6.addNode(oNode15);
						oNode6.addNode(oNode16);

						oNode19.addNode(oNode20);
						oNode19.addNode(oNode21);
						
						oNode22.addNode(oNode23);
						oNode22.addNode(oNode24);
						oNode22.addNode(oNode25);
						
						//Sensor Data Start
						oNode26.addNode(oNode27);
						oNode26.addNode(oNode28);
						oNode26.addNode(oNode29);
						
						
						//sensor Data End 
						
						// add Tree Node root to the Tree
						reportsTree.addNode(oNode1);
						reportsTree.addNode(oNode2);
						reportsTree.addNode(oNode3);
						reportsTree.addNode(oNode4);
						reportsTree.addNode(oNode5);
						reportsTree.addNode(oNode6);
						reportsTree.addNode(oNode22);
						reportsTree.addNode(oNode26);
						reportsTree.addNode(oNode30);
						reportsTree.addNode(oNodeGoto);
						
						reportsTree.addNode(oNode19);
						
						reportsTreeLayout.addContent(reportsTree);

						reportsTreePanel.addContent(reportsTreeLayout);
						reportsTreePanel.setHeight("657px");
						reportsTreeCell.addContent(reportsTreePanel);
						var versionFlag=true;
						function exploreNodeView(oControlEvent) {
							var viewObject = null;
							var selectedNodeName = oControlEvent.getSource()
									.getText();
							console.log("Selected NODE:" + selectedNodeName);
							
							switch(selectedNodeName)
							{
							
							case "Average Hold Time":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/AverageHoldTime.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.Average_Hold_Time");	
								break;
								
							case "Equipment":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsPerEquipment.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.DefectsPerEquipment");	
								break;
								
								
							case "Operator":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsPerOperator.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.DefectsPerOperator");	
								break;
								
							case "Production Line":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsPerProductionLine.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.DefectsPerProductionLine");	
								break;
								
							case "Operation":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsPerOperation.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.DefectsPerOperation");	
								break;
								
							case "Per Equipment":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsDistnPerEquipment.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.DefectsDistributionPerEquipment");	
								break;
								
								
							case "Per Operator":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsDistnPerOperator.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.DefectsDistributionPerOperator");	
								break;
								
							case "Per Production Line":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsDistnPerProductionLine.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.DefectsDistributionPerProductionLine");	
								break;
							case "Equipment Defects":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/EquipmentDefects.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}
								break;
							case "Per Operation":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsDistnPerOperation.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.DefectsDistributionPerOperation");	
								break;
								
								
							case "Work In Progress":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/WorkInProcess.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.WorkInProgress");	
								break;
								
							case "How Am I Doing":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/HowIAMDoing.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.HowAmIDoing");	
								break;
								
								
							case "Throughput":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/ThroughPut.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.Throughput");	
								break;
								
							case "Statistical Process Control":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/SPC.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.Statistical_Process_Control");	
								break;
								
							case "Hold Unit Count":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/HoldUnitCount.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.Hold_Unit_Count");	
								break;
							case "Flow Diagrams":
								if(versionFlag)
								{
									var htmlObj = new sap.ui.core.HTML(
									{
										content : '<div>'
												+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/alpha.html" name="editorHTML">'
												+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
												+ '</object>' + '</div>'
									});
									viewObject = createPanelForHTML(selectedNodeName, htmlObj)
								}else
									viewObject = createPanelAndView(selectedNodeName,"com.atachi.base.analytics.WorkInProgress");	
								break;
								
							case "Flow Model":
								if(versionFlag)
								{
									var htmlObj = new sap.ui.core.HTML(
									{
										content : '<div>'
												+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/FlowModelDiagram.html" name="editorHTML">'
												+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
												+ '</object>' + '</div>'
									});
									viewObject = createPanelForHTML(selectedNodeName, htmlObj)
								}else
									viewObject = createPanelAndView(selectedNodeName,"com.atachi.base.analytics.WorkInProgress");	
								break;
							
							case "Bubbles Model":
								if(versionFlag)
								{
									var htmlObj = new sap.ui.core.HTML(
									{
										content : '<div>'
												+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/BubblesModelDiagram.html" name="editorHTML">'
												+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
												+ '</object>' + '</div>'
									});
									viewObject = createPanelForHTML(selectedNodeName, htmlObj)
								}else
									viewObject = createPanelAndView(selectedNodeName,"com.atachi.base.analytics.WorkInProgress");	
								break;
							case "Mold Usage Time":
								if(versionFlag)
								{
									var htmlObj = new sap.ui.core.HTML(
									{
										content : '<div>'
												+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/MoldUsageTime.html" name="editorHTML">'
												+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
												+ '</object>' + '</div>'
									});
									viewObject = createPanelForHTML(selectedNodeName, htmlObj)
								}else
									viewObject = createPanelAndView(selectedNodeName,"com.atachi.base.analytics.MoldUsageTime");	
								break;
							case "Mold Repair Count":
								if(versionFlag)
								{
									var htmlObj = new sap.ui.core.HTML(
									{
										content : '<div>'
												+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/MoldRepairCount.html" name="editorHTML">'
												+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
												+ '</object>' + '</div>'
									});
									viewObject = createPanelForHTML(selectedNodeName, htmlObj)
								}else
									viewObject = createPanelAndView(selectedNodeName,"com.atachi.base.analytics.MoldRepairCount");	
								break;
							case "Mold Most Expensive/Fragile Section":
								if(versionFlag)
								{
									var htmlObj = new sap.ui.core.HTML(
									{
										content : '<div>'
												+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/MoldMostExpensiveORFragileSection.html" name="editorHTML">'
												+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
												+ '</object>' + '</div>'
									});
									viewObject = createPanelForHTML(selectedNodeName, htmlObj)
								}else
									viewObject = createPanelAndView(selectedNodeName,"com.atachi.base.analytics.MoldMostExpensiveORFragileSection");	
								break;
							case "PulseCounter Sensor":
								if(versionFlag) 
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/PulseCounterSensor.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.PulseCounterSensor");	
								break;
								
							case "Energy Sensor":
								if(versionFlag) 
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/EnergySensor.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.EnergySensor");	
								break;
							case "Humidity Sensor":
								if(versionFlag) 
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/HumiditySensor.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.HumiditySensor");	
								break;
							case "Kepware Data":
								if(versionFlag)
									{
									var htmlObj = new sap.ui.core.HTML(
											{
												content : '<div>'
														+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/KepwareTagData.html" name="editorHTML">'
														+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
														+ '</object>' + '</div>'
											});
									viewObject = createPanelForHTML(
											selectedNodeName, htmlObj)
									}else
										viewObject = createPanelAndView(
												selectedNodeName,
												"com.atachi.base.analytics.KepwareTagData");	
								break;
								
							case "Goto Old Version":
								versionFlag=false;
								oNodeGoto.setText("Goto New Version")
								break;
							case "Goto New Version":
								versionFlag=true;
								oNodeGoto.setText("Goto Old Version")
								break;
						
							}
							
							reportsMainCell.removeAllContent();
							reportsMainCell.addContent(viewObject);

						}

						var reportsLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '1300px',
									columns : 2,
									widths : [ '220px', '1098px' ]
								});

						reportsTreeCell.setRowSpan(5);
						reportsTreeCell
								.setVAlign(sap.ui.commons.layout.VAlign.Top);

						var reportsMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
						reportsMainCell
								.setVAlign(sap.ui.commons.layout.VAlign.Top);

						reportsLayout.createRow(reportsTreeCell,
								reportsMainCell);

						return reportsLayout;
					}

				});

function createPanelAndView(panelDesc, viewName) {
	var panel = new sap.ui.commons.Panel();
	panel.setTitle(new sap.ui.core.Title({
		text : panelDesc
	}));
	var view = sap.ui.view({

		viewName : viewName,
		type : sap.ui.core.mvc.ViewType.JS
	});
	panel.removeAllContent();
	panel.addContent(view);
	return panel;
}

function createPanelForHTML(panelDesc, htmlObj) {
	var panel = new sap.ui.commons.Panel();
	panel.setTitle(new sap.ui.core.Title({
		text : panelDesc
	}));

	panel.removeAllContent();
	panel.addContent(htmlObj);
	return panel;
}