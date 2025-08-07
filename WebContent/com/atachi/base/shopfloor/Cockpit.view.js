ANALYTICS_TAB = {
    "Nodes": [{
        "Nodevalue": "Defects__Operator"
    }, {
        "Nodevalue": "Defects__Equipment"
    }, {
        "Nodevalue": "Defects__Operation"
    }, {
        "Nodevalue": "Defects__Production Line"
    }, {
        "Nodevalue": "DefectDistribution__Per Operator"
    }, {
        "Nodevalue": "DefectDistribution__Per Equipment"
    }, {
        "Nodevalue": "DefectDistribution__Per Operation"
    }, {
        "Nodevalue": "DefectDistribution__Per Production Line"
    }, {
        "Nodevalue": "Hold__Average Hold Time"
    }, {
        "Nodevalue": "Hold__Hold Unit Count"
    }, {
        "Nodevalue": "Statistical Process Control"
    }, {
        "Nodevalue": "Throughput"
    }, {
        "Nodevalue": "WorkInProgress__Work In Progress"
    }, {
        "Nodevalue": "WorkInProgress__How Am I Doing"
    }]
};
sap.ui.jsview("com.atachi.base.shopfloor.Cockpit", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Cockpit";
    },
    createContent: function(oController) {
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var analyticspanel = new sap.ui.commons.Panel({
            showCollapseIcon: false
        });
        analyticspanel.setHeight("350px");
        var shoppanel = new sap.ui.commons.Panel({
            showCollapseIcon: false
        });
        shoppanel.setHeight("350px");
        var oCollapseButton = new sap.ui.commons.Button({
            icon: "images/panelicon.png",
            press: function(e) {
                if (!shoppanel.getCollapsed()) {
                    console.log("shoppanel", shoppanel.getHeight());
                    shoppanel.setCollapsed(true);
                    if (analyticspanel.getCollapsed()) {} else {
                        analyticspanel.setHeight("700px");
                    }
                } else {
                    if (!analyticspanel.getCollapsed()) {
                        shoppanel.setHeight("350px");
                        analyticspanel.setHeight("350px");
                        shoppanel.setCollapsed(false);
                    } else {
                        shoppanel.setHeight("700px");
                        shoppanel.setCollapsed(false);
                    }
                }
            }
        });
        var oCollapseButton1 = new sap.ui.commons.Button({
            icon: "images/panelicon.png",
            press: function(e) {
                if (!analyticspanel.getCollapsed()) {
                    console.log("samples");
                    analyticspanel.setCollapsed(true);
                    if (shoppanel.getCollapsed()) {} else {
                        shoppanel.setHeight("700px");
                    }
                } else {
                    if (!shoppanel.getCollapsed()) {
                        analyticspanel.setHeight("350px");
                        shoppanel.setHeight("350px");
                        analyticspanel.setCollapsed(false);
                    } else {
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
        var saveAsCockpit = new sap.ui.commons.Button({
            text: "Save Your Cockpit",
            press: saveCockpit
        });
        var shopfloorLabel = new sap.ui.commons.Label({
            text: "Shop Floor:"
        });
        var shopfloorCombo = new sap.ui.commons.DropdownBox({
            editable: true,
            change: function(oEvent) {
                var selectedTab = this.getValue();
                if (selectedTab != null && selectedTab != "" && selectedTab != undefined && selectedTab != "Select") {
                    shopfloorForm(selectedTab);
                } else {
                    shopfloor_MainCell.removeAllContent();
                }
            }
        });
        var analyticLabel = new sap.ui.commons.Label({
            text: "Analytics:"
        });
        var analyticCombo = new sap.ui.commons.DropdownBox({
            editable: true,
            change: function(oEvent) {
                var selectedTab = analyticCombo.getValue();
                if (analyticCombo.getValue() != null && analyticCombo.getValue() != "" && analyticCombo.getValue() != undefined && analyticCombo.getValue() != "Select") {
                    analyticsform(selectedTab);
                } else {
                    analyticMainCell.removeAllContent();
                }
            }
        });
        var entityTypeList = SHOPFLOOR_TREENODES.TreeNodes;
        if (entityTypeList != null && entityTypeList.length > 0) {
            shopfloorCombo.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
            for (var index = 0; entityTypeList.length > index; index++) {
                if (entityTypeList[index].Node != "Cockpit") {
                    shopfloorCombo.addItem(new sap.ui.core.ListItem({
                        text: entityTypeList[index].Node
                    }));
                }
            }
        }
        var entityTypeList_A = ANALYTICS_TAB.Nodes;
        if (entityTypeList_A != null && entityTypeList_A.length > 0) {
            analyticCombo.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
            for (var index = 0; entityTypeList_A.length > index; index++) {
                analyticCombo.addItem(new sap.ui.core.ListItem({
                    text: entityTypeList_A[index].Nodevalue
                }));
            }
        }
      
        defaultTabs();

        function saveCockpit() {
            var data = {};
            var createJSONData = {};
            if (shopfloorCombo.getValue() != null && shopfloorCombo.getValue() != "" && shopfloorCombo.getValue() != undefined && shopfloorCombo.getValue() != "Select") {
                var shopfloor = shopfloorCombo.getValue();
            } else {
                shopfloorCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "ShopFloor", "Please Select ShopFloor Object");
                return false;
            }
            if (analyticCombo.getValue() != null && analyticCombo.getValue() != "" && analyticCombo.getValue() != undefined && analyticCombo.getValue() != "Select") {
                var analytics = analyticCombo.getValue();
            } else {
                analyticCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Analytics", "Please Select Analytics Object");
                return false;
            }
            data.ShopFloorForm = shopfloor;
            data.CreationTime = new Date();
            data.UserId = sessionUserId;
            data.AnalyticsForm = analytics;
            createJSONData.EntityName = "Cockpit";
            createJSONData.JSONEntityData = data;
            createJSONData.KeyData = {
                UserId: sessionUserId
            };
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function defaultTabs() {
            var viewData = {};
            viewData.EntityName = "Cockpit";
            viewData.Projection = {
                UserId: true,
                ShopFloorForm: true,
                AnalyticsForm: true
            };
            viewData.Condition = [{
                ColumnName: "UserId",
                Value: sessionUserId
            }];
            viewData.Limit = 500;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("UserId", datavalue);
                    console.log("sessionUserId", sessionUserId);
                    if (datavalue.length > 0) {
                        if (datavalue[0].UserId === sessionUserId) {
                            var shopfloorTab = datavalue[0].ShopFloorForm.toString();
                            var analyticsTab = datavalue[0].AnalyticsForm.toString();
                            shopfloorForm(shopfloorTab);
                            shopfloorCombo.setValue(shopfloorTab);
                            analyticCombo.setValue(analyticsTab);
                            analyticsform(analyticsTab);
                        }
                    } else {
                        var shopfloorTab = shopfloorCombo.getValue();
                        console.log("shopfloorTab", shopfloorTab);
                        var analyticsTab = analyticCombo.getValue();
                        console.log("shopfloorTab", analyticsTab);
                        shopfloorForm(shopfloorTab);
                        analyticsform(analyticsTab);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function shopfloorForm(selectedTab) {
            var entityType = SHOPFLOOR_TREENODES.TreeNodes;
            if (entityType != null && entityType.length > 0) {
                for (var index = 0; entityType.length > index; index++) {
                    if (selectedTab == entityType[index].Node) {
                        var selectedViewName = entityTypeList[index].ViewName;
                        var view = sap.ui.view({
                            viewName: "com.atachi.base.shopfloor." + selectedViewName,
                            type: sap.ui.core.mvc.ViewType.JS
                        });
                        shoppanel.removeAllContent();
                        shoppanel.setTitle(new sap.ui.core.Title({
                            text: selectedTab + "                                                               "
                        }));
                        shoppanel.addButton(oCollapseButton);
                        shoppanel.addContent(view);
                        shopfloor_MainCell.removeAllContent();
                        shopfloor_MainCell.addContent(shoppanel);
                    }
                }
            }
        }

        function analyticsform(analyticsTab) {
            var selectedTab = analyticsTab.split("__");
            var viewName = null;
            var selectedTabValue = null;
            if (selectedTab[1] == null || selectedTab[1] == "") {
                analyticsTabs(selectedTab[0]);
            } else {
                analyticsTabs(selectedTab[1]);
            }
            
        }
        var versionFlag = true;

        function analyticsTabs(selectedNodeName) {
            var viewObject = null;
            switch (selectedNodeName) {
                case "Hold":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/HoldUnitCount.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.Hold_Unit_Count";
                        break;
                    }
                case "Operator":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsPerOperator.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.DefectsPerOperator";
                        break;
                    }
                case "Equipment":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsPerEquipment.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.DefectsPerEquipment";
                        break;
                    }
                case "Operation":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsPerOperation.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.DefectsPerOperation";
                        break;
                    }
                case "Production Line":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsPerProductionLine.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.DefectsPerProductionLine";
                        break;
                    }
                case "Per Operator":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsDistnPerOperator.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.DefectsDistributionPerOperator";
                        break;
                    }
                case "Per Equipment":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsDistnPerEquipment.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.DefectsDistributionPerEquipment";
                        break;
                    }
                case "Per Operation":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsDistnPerOperation.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.DefectsDistributionPerOperation";
                        break;
                    }
                case "Per Production Line":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/DefectsDistnPerProductionLine.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.DefectsDistributionPerProductionLine";
                        break;
                    }
                case "Throughput":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/ThroughPut.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.Throughput";
                        break;
                    }
                case "Work In Progress":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/WorkInProcess.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.WorkInProgress";
                        break;
                    }
                case "How Am I Doing":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/HowIAMDoing.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.HowAmIDoing";
                        break;
                    }
                case "Hold Unit Count":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/HoldUnitCount.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.Hold_Unit_Count";
                        break;
                    }
                case "Average Hold Time":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/AverageHoldTime.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.Average_Hold_Time";
                        break;
                    }
                case "Statistical Process Control":
                    {
                        if (versionFlag) {
                            var htmlObj = new sap.ui.core.HTML({
                                content: '<div>' + '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/analytics/SPC.html" name="editorHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                            });
                            viewObject = createPanelForHTML(selectedNodeName, htmlObj);
                        } else viewObject = "com.atachi.base.analytics.Statistical_Process_Control";
                        break;
                    }
                 
                default:
                    break;
            }
            return viewObject;
        }

        function createPanelForHTML(panelDesc, htmlObj) {
            analyticspanel.setTitle(new sap.ui.core.Title({
                text: panelDesc
            }));
            analyticspanel.removeAllContent();
            //analyticspanel.setTitle(new sap.ui.core.Title({text: selectedTabValue+"                                                               "}));
            analyticspanel.addButton(oCollapseButton1);
            analyticspanel.addContent(htmlObj);
            analyticMainCell.removeAllContent();
            analyticMainCell.addContent(analyticspanel);
        }
       
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1088px',
            columns: 6,
            widths: ['100px', '160px', '100px', '160px', '160px', '460px']
        });
        layoutUnit.createRow(shopfloorLabel, shopfloorCombo, analyticLabel, analyticCombo, saveAsCockpit, ServerResponse);
       
        layoutUnit.createRow(shopfloor_MainCell);
        layoutUnit.createRow(analyticMainCell);
        return layoutUnit;
    }
});