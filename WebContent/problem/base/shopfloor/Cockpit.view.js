ANALYTICS_TAB={
		"Nodes":[{"Nodevalue" :"Defects__Operator"},
		{"Nodevalue" :"Defects__Equipment"},
		{"Nodevalue" :"Defects__Operation"},
		{"Nodevalue" :"Defects__Production Line"},
		{"Nodevalue" :"DefectDistribution__Per Operator"},
		{"Nodevalue" :"DefectDistribution__Per Equipment"},
		{"Nodevalue" :"DefectDistribution__Per Operation"},
		{"Nodevalue" :"DefectDistribution__Per Production Line"},
		{"Nodevalue" :"Hold__Average Hold Time"},
		{"Nodevalue" :"Hold__Hold Unit Count"},
		{"Nodevalue" :"Statistical Process Control"},
		{"Nodevalue" :"Throughput"},
		{"Nodevalue" :"WorkInProgress__Work In Progress"},
		{"Nodevalue" :"WorkInProgress__How Am I Doing"}]
};
sap.ui.jsview("problem.base.shopfloor.Cockpit", {
	getControllerName : function() 
	{
		return "problem.base.shopfloor.Cockpit";
	},
	createContent : function(oController) 
	{
		
			
		ServerResponse = new sap.ui.commons.TextView({
			design : sap.ui.commons.TextViewDesign.H5
		});

		

			  var analyticspanel = new sap.ui.commons.Panel({showCollapseIcon: false});
			  analyticspanel.setHeight("350px");
			  
			  var shoppanel = new sap.ui.commons.Panel({showCollapseIcon: false});
			  shoppanel.setHeight("350px");
			  
			  var oCollapseButton = new sap.ui.commons.Button({
				    icon: "images/panelicon.png",
			        press: function (e) {            
			            if (!shoppanel.getCollapsed()) {
			            	console.log("shoppanel",shoppanel.getHeight());
			            	shoppanel.setCollapsed(true);
			            	if(analyticspanel.getCollapsed())
			            	{			            	
			            	}
			            	else
			            	{
			            		analyticspanel.setHeight("700px");
			            	
			            	}
			            }			           
			            else{
			            	
			            		if(!analyticspanel.getCollapsed()){
					            	shoppanel.setHeight("350px");
					            	analyticspanel.setHeight("350px");
					            	shoppanel.setCollapsed(false);
					            	
			            		}
			            		else
			            			{
			            				shoppanel.setHeight("700px");
			            				shoppanel.setCollapsed(false);
			            			
			            			}
			       		            	
			            	
			            }
			        }
			    });    
			  
			  var oCollapseButton1 = new sap.ui.commons.Button({
				   icon: "images/panelicon.png",
			        press: function (e) {            
			            if (!analyticspanel.getCollapsed()) {
			                console.log("samples");
			                analyticspanel.setCollapsed(true);
			                	if(shoppanel.getCollapsed())
				            	{
			                		
				            	}
			                	else
			                	{
			                		shoppanel.setHeight("700px");	
			                
			                	}
			                
			            } 
			            else{
			            	
			            	
			            	if(!shoppanel.getCollapsed()){
			            		analyticspanel.setHeight("350px");
			            		shoppanel.setHeight("350px");
				            	analyticspanel.setCollapsed(false);
				            	
		            		}
		            		else
		            			{
		            				analyticspanel.setHeight("700px");
					            	analyticspanel.setCollapsed(false);
					            }
			            	
			            }
			        }
			    });    
		
			   shoppanel.addButton(oCollapseButton);
			   analyticspanel.addButton(oCollapseButton1);

		
		
		
		var analyticMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
		analyticMainCell.setColSpan(6);
		analyticMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
		
		
		var shopfloor_MainCell = new sap.ui.commons.layout.MatrixLayoutCell();
		shopfloor_MainCell.setColSpan(6);
		shopfloor_MainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
		
		
		var saveAsCockpit  = new sap.ui.commons.Button({text:"Save Your Cockpit",press:saveCockpit});
		
		var shopfloorLabel = new sap.ui.commons.Label({
			text : "Shop Floor:"
		});
		var shopfloorCombo = new sap.ui.commons.DropdownBox(
				{ 
					 editable: true,
				     change:function(oEvent)
		             {
		            	 var selectedTab = this.getValue();
		            	 shopfloorForm(selectedTab);
		            		
		             }
				});	
		

		var analyticLabel = new sap.ui.commons.Label({
			text : "Analytics:"
		});
		var analyticCombo = new sap.ui.commons.DropdownBox( {
             editable: true,
             change:function(oEvent)
             { 
            	 var selectedTab = analyticCombo.getValue();
            	 analyticsform(selectedTab);
             	
             
             }
           });
		
		var entityTypeList = SHOPFLOOR_TREENODES.TreeNodes;
		if (entityTypeList != null && entityTypeList.length > 0) {
			for (var index = 0; entityTypeList.length > index; index++) {
				if(entityTypeList[index].Node!="Cockpit"){
				shopfloorCombo.addItem(new sap.ui.core.ListItem({text : entityTypeList[index].Node}));
				
				}
			}
			//analyticCombo.fireChange()
		}
		
		var entityTypeList_A = ANALYTICS_TAB.Nodes;
		if (entityTypeList_A != null && entityTypeList_A.length > 0) {
			for (var index = 0; entityTypeList_A.length > index; index++) {			
				analyticCombo.addItem(new sap.ui.core.ListItem({text : entityTypeList_A[index].Nodevalue}));
				}
			//analyticCombo.fireChange();
		}
		//shopfloorCombo.fireChange();
		//analyticCombo.fireChange();
		defaultTabs();
		function saveCockpit()
		{
			var data={};
			var createJSONData={};
			var shopfloor = shopfloorCombo.getValue();
			var analytics = analyticCombo.getValue();
			data.ShopFloorForm		 = shopfloor;
    		data.CreationTime		 = new Date();
    		data.UserId     		 = sessionUserId;
    		data.AnalyticsForm     	 = analytics;
    		
    		createJSONData.EntityName = "Cockpit";
			createJSONData.JSONEntityData = data;
			createJSONData.KeyData = {
					UserId : sessionUserId
			};
			$.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/AddOrUpdateService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(createJSONData),
						dataType : "json",
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
							console.log("Result==>",response);
							ServerResponse.setText(JSON.stringify(response));
						},
						error : function(response) {
							console.log("Request Failed==>",response);
							if (response.responseText.indexOf('<html>') == -1)
								ServerResponse.setText(JSON.stringify(response.responseText));
							else
								ServerResponse.setText("Invalid Service Name");
						},

					});
			
			
		}
		

		function defaultTabs()
		{			
				var viewData = {};
				viewData.EntityName = "Cockpit";
				viewData.Projection = {UserId:true,ShopFloorForm:true,AnalyticsForm:true};
				viewData.Condition =  [{ColumnName : "UserId",Value : sessionUserId}];
				viewData.Limit =500;
				$.ajax({type : "POST",
							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
							contentType : "application/json",
							data : JSON.stringify(viewData),
							dataType : "json",
							beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(datavalue) 
							{
								console.log("UserId",datavalue);
								console.log("sessionUserId",sessionUserId);		
								if(datavalue.length>0)		{				
								if(datavalue[0].UserId===sessionUserId)
								{
								 var shopfloorTab = datavalue[0].ShopFloorForm.toString();
								 var analyticsTab = datavalue[0].AnalyticsForm.toString();								 
								 shopfloorForm(shopfloorTab);
								 shopfloorCombo.setValue(shopfloorTab);
								 analyticCombo.setValue(analyticsTab);
								 analyticsform(analyticsTab);							 
								}}
								else
								{
									var shopfloorTab = shopfloorCombo.getValue();
									console.log("shopfloorTab",shopfloorTab);
									var analyticsTab = analyticCombo.getValue();
									console.log("shopfloorTab",analyticsTab);
									shopfloorForm(shopfloorTab);
									analyticsform(analyticsTab);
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
		}
		function shopfloorForm(selectedTab){
		var entityType = SHOPFLOOR_TREENODES.TreeNodes;
		if (entityType != null && entityType.length > 0) {
			for (var index = 0; entityType.length > index; index++) {
			if(selectedTab == entityType[index].Node)
			{
					var selectedViewName = entityTypeList[index].ViewName;
					var view = sap.ui.view({viewName: "problem.base.shopfloor." + selectedViewName, type: sap.ui.core.mvc.ViewType.JS});
					shoppanel.removeAllContent();
					shoppanel.setTitle(new sap.ui.core.Title({text: selectedTab+"                                                               "}));
					shoppanel.addButton(oCollapseButton);
					shoppanel.addContent(view);
					shopfloor_MainCell.removeAllContent();
					shopfloor_MainCell.addContent(shoppanel);
			}
		}

		}
	}
		function analyticsform(analyticsTab)
		{
		     var selectedTab = analyticsTab.split("__");
			 var viewName    = null;
			 var selectedTabValue=null;
         	 if(selectedTab[1]==null||selectedTab[1]=="")
         	 {
         		analyticsTabs(selectedTab[0]);
         		//selectedTabValue=selectedTab[0];
         	 }
         	 else
         	 {
         		analyticsTabs(selectedTab[1]);
         		//selectedTabValue=selectedTab[1];
         	 }         	 
         	/*var view = sap.ui.view({viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
         	analyticspanel.removeAllContent();         	
         	analyticspanel.setTitle(new sap.ui.core.Title({text: selectedTabValue+"                                                               "}));
         	analyticspanel.addButton(oCollapseButton1);
         	analyticspanel.addContent(view);			
         	analyticMainCell.removeAllContent();
			analyticMainCell.addContent(analyticspanel);*/
		}
		
		var versionFlag=true;
		function analyticsTabs(selectedNodeName)
		{   var viewObject= null;
			switch(selectedNodeName)
			{
			case "Hold":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.Hold_Unit_Count";
			    break;
				}
			case "Operator":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.DefectsPerOperator";	
			break;
			}
			case "Equipment":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.DefectsPerEquipment";	
			break;}
			case "Operation":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.DefectsPerOperation";	
			break;}
			case "Production Line":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = 
							"problem.base.analytics.DefectsPerProductionLine";	
			break;}
			case "Per Operator":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.DefectsDistributionPerOperator";	
			break;
			}
			case "Per Equipment":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.DefectsDistributionPerEquipment";	
			break;
			}
			case "Per Operation":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.DefectsDistributionPerOperation";	
			break;}
			case "Per Production Line":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.DefectsDistributionPerProductionLine";	
			break;
			}
			case "Throughput":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.Throughput";	
			break;
			}			
			case "Work In Progress":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.WorkInProgress";	
				break;
			}
			case "How Am I Doing":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.HowAmIDoing";	
			break;
			}
			case "Hold Unit Count":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.Hold_Unit_Count";	
				break;
				}
			case "Average Hold Time":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject ="problem.base.analytics.Average_Hold_Time";	
			
				break;}
			case "Statistical Process Control":{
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
						selectedNodeName, htmlObj);
				}else
					viewObject = "problem.base.analytics.Statistical_Process_Control";	
				break;
			}			
			/*case "Goto Old Version":
				versionFlag=false;
				oNodeGoto.setText("Goto New Version");
				break;
			case "Goto New Version":
				versionFlag=true;
				oNodeGoto.setText("Goto Old Version");
				break;*/
			default:
				break;
			}
			return viewObject;
		}
		
		function createPanelForHTML(panelDesc, htmlObj) {
			//var panel = new sap.ui.commons.Panel();
			analyticspanel.setTitle(new sap.ui.core.Title({
				text : panelDesc
			}));
			
			analyticspanel.removeAllContent();         	
         	//analyticspanel.setTitle(new sap.ui.core.Title({text: selectedTabValue+"                                                               "}));
         	analyticspanel.addButton(oCollapseButton1);
         	analyticspanel.addContent(htmlObj);			
         	analyticMainCell.removeAllContent();
			analyticMainCell.addContent(analyticspanel);
			//return analyticspanel;
		}
		
		
	/*	function createPanelAndView(panelDesc, viewName) {
			  var panel = new sap.ui.commons.Panel();
			  panel.setTitle(new sap.ui.core.Title({text: panelDesc}));
			  panel.setHeight("300px");
			  var view = sap.ui.view({			  
			  viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
			  var oCollapseButton = new sap.ui.commons.Button({
				  text:"Collapse",
			        press: function (e) {            
			            if (!panel.getCollapsed()) {
			              
			            	panel.setCollapsed(true);
			              
			            } else {
			               
			            	panel.setCollapsed(false);
			            	
			            }
			        }
			    });    
			  panel.addButton(oCollapseButton);
			  panel.removeAllContent();
			  panel.addContent(view);
			  return panel;
		}*/

		var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1088px',
			columns : 6,
			widths : [ '100px', '160px', '100px', '160px',
						'160px', '460px']});
		
		layoutUnit.createRow(shopfloorLabel,shopfloorCombo,analyticLabel,analyticCombo,saveAsCockpit,ServerResponse);
		/*
		
		serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseMLC.setColSpan(4);
		serverResponseMLC.addContent(ServerResponse);	
		layoutUnit.createRow(serverResponseMLC);
		
		*/layoutUnit.createRow(shopfloor_MainCell);
		layoutUnit.createRow(analyticMainCell);
		return layoutUnit;
	}
});