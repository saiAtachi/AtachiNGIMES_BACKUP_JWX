var simulationEntityType = null;
sap.ui.jsview("com.atachi.base.simulation.simulation_main", {
    getControllerName: function() {
        return "com.atachi.base.simulation.simulation_main";
    },
    createContent: function(oController) {
        // Declaring variables
        var simulationTreeCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var simulationTreeLayout = new sap.ui.layout.VerticalLayout({
            width: "195px"
        });
        // Main sapuration tree design and initialization
        var simulationTree = new sap.ui.commons.Tree({});
        simulationTree.setShowHeader(false);
        simulationTree.setWidth("190px");
        simulationTree.setShowHeaderIcons(true);
        simulationTree.setShowHorizontalScrollbar(false);
        simulationTree.destroyNodes();
        var simulationTreePanel = new sap.ui.commons.Panel();
        simulationTreePanel.setTitle(new sap.ui.core.Title({
            text: "Simulation Objects"
        }));
        var simulationNodeArray = [];
        var viewData1 = {}; //,ContextId:{ContextId:true,EmployeeName:true}
        viewData1.EntityName = "SimulationAttributes";
        viewData1.Projection = {
            EntityType: true
        };
        viewData1.schemaName = schemaPackName;
        viewData1.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewData1),
            dataType: "json",
            success: function(finalvalue) {
                var entityTypeList = finalvalue;
                if (entityTypeList != null && entityTypeList.length > 0) {
                    for (var index = 0; entityTypeList.length > index; index++) {
                        var node = new sap.ui.commons.TreeNode({
                            text: entityTypeList[index].EntityType,
                            expanded: true,
                            selected: exploreNodeView
                        });
                        var simulationModelValue = "baseSapModel" + entityTypeList[index].EntityType + ">/simulationRows";
                        var simulationNameValue = "baseSapModel" + entityTypeList[index].EntityType + ">AttributeName";
                        console.log("simulationModelValue" + simulationModelValue);
                        var childNodesTemplate = new sap.ui.commons.TreeNode({
                            selected: childNodeView
                        });
                        childNodesTemplate.bindProperty("text", simulationNameValue);
                        childNodesTemplate.setExpanded(false);
                        node.bindAggregation("nodes", simulationModelValue, childNodesTemplate);
                        simulationTree.addNode(node);
                        simulationNodeArray[simulationNodeArray.length] = node;
                        simulationTree.collapseAll();
                        simulationTreeLayout.addContent(simulationTree);
                        simulationTreePanel.addContent(simulationTreeLayout);
                        simulationTreePanel.setHeight("500px");
                        simulationTreeCell.addContent(simulationTreePanel);
                    }
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) console.log(JSON.stringify(response.responseText));
                else console.log("Invalid Service Name");
            },
        });
        /*  $.get(capaService + "/getDistinctSimulationEntityType", function(data) {
           console.log("Entity Type",data);
            var entityTypeList = data.d.results;
            if (entityTypeList != null && entityTypeList.length > 0) {

              for (var index = 0; entityTypeList.length > index; index++) {

                var node = new sap.ui.commons.TreeNode({
                  text: entityTypeList[index].EntityType, expanded: true,
                  selected: exploreNodeView});
                var simulationModelValue="baseSapModel"+entityTypeList[index].EntityType+">/simulationRows";
                var simulationNameValue="baseSapModel"+entityTypeList[index].EntityType+">AttributeName";
                
                console.log("simulationModelValue"+simulationModelValue);
                
                var childNodesTemplate = new sap.ui.commons.TreeNode(
                        {selected: childNodeView});

                childNodesTemplate
                        .bindProperty("text", simulationNameValue);
                childNodesTemplate.setExpanded(false);
                
                
                node.bindAggregation("nodes", simulationModelValue,
                        childNodesTemplate);
                
                simulationTree.addNode(node);
                simulationNodeArray[simulationNodeArray.length]=node;
               
                simulationTree.collapseAll();
                simulationTreeLayout.addContent(simulationTree);
                
                simulationTreePanel.addContent(simulationTreeLayout);
                simulationTreePanel.setHeight("500px");
                simulationTreeCell.addContent(simulationTreePanel);
              }

            }

          }, "json");*/
        // Tree Node End Point
        function collapseOtherNodes(excludeNode) {
            for (var nodeIndex = 0; nodeIndex < simulationNodeArray.length; nodeIndex++) {
                if (simulationNodeArray[nodeIndex].getText() != excludeNode) {
                    simulationNodeArray[nodeIndex].destroyNodes();
                } else {
                    simulationNodeArray[nodeIndex].expand();
                }
            }
        }

        function childNodeView(oControlEvent) {
            console.log("simulationKeyGlobal-child" + simulationKeyGlobal);
            simulationKeyGlobal = oControlEvent.getSource().getText();
            var panelObj = createPanelAndView(simulationEntityType + " Add or Remove ", "com.atachi.base.simulation.simulation_modification");
            setLayoutChildTree(panelObj);
            collapseOtherNodes(simulationEntityType);
        }

        function exploreNodeView(oControlEvent) {
            simulationKeyGlobal = oControlEvent.getSource().getText();
            console.log("simulationKeyGlobal-Explore" + simulationKeyGlobal);
            simulationEntityType = simulationKeyGlobal;
            var viewData1 = {}; //,ContextId:{ContextId:true,EmployeeName:true}
            viewData1.EntityName = "SimulationAttributes";
            viewData1.Condition = [{
                ColumnName: "EntityType",
                Value: simulationEntityType
            }];
            viewData1.Projection = {
                AttributeName: true
            };
            viewData1.schemaName = schemaPackName;
            viewData1.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData1),
                dataType: "json",
                success: function(finalvalue) {
                    var baseSapModel = new sap.ui.model.json.JSONModel();
                    baseSapModel.setData({
                        simulationRows: finalvalue
                    });
                    var modelValue = "baseSapModel" + simulationKeyGlobal;
                    console.log("modelValue" + modelValue);
                    sap.ui.getCore().setModel(baseSapModel, modelValue);
                    if (finalvalue.length > 0) {
                        console.log("Sample", finalvalue);
                        var panelObj = createPanelAndView(simulationKeyGlobal + " Explore ", "com.atachi.base.simulation.simulation_explore");
                        setLayoutRootTree(panelObj);
                        collapseOtherNodes(simulationKeyGlobal);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) console.log(JSON.stringify(response.responseText));
                    else console.log("Invalid Service Name");
                },
            });
            /*      $.get(capaService + "/getCombinedSimulationName(entityTypeParam='"+simulationEntityType+"')",
                          function(data) {
                            var baseSapModel = new sap.ui.model.json.JSONModel();
                            baseSapModel.setData({simulationRows: data.d.results});
                            var modelValue="baseSapModel"+simulationKeyGlobal;
                            console.log("modelValue"+modelValue);
                            sap.ui.getCore().setModel(baseSapModel, modelValue);
                            
                            if (data.d.results != null && data.d.results.length > 0) {

                              var panelObj = createPanelAndView(simulationKeyGlobal
                                      + " Explore ",
                                      "com.atachi.base.simulation.simulation_explore");
                              setLayoutRootTree(panelObj);
                              collapseOtherNodes(simulationKeyGlobal);
                            } else {

                             
                              
                              var panelObj = createPanelAndView(simulationEntityType + " Add or Remove ",
                                      "com.atachi.base.simulation.simulation_modification");
                              setLayoutChildTree(panelObj);
                              collapseOtherNodes(simulationEntityType);
                            }
                          }, "json");*/
        }
        var simulationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1300px',
            columns: 3,
            widths: ['200px', '1100px']
        });
        simulationTreeCell.setRowSpan(5);
        simulationTreeCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        var simulationMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
        simulationMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        simulationLayout.createRow(simulationTreeCell, simulationMainCell);

        function setLayoutRootTree(tablePanel) {
            simulationMainCell.removeAllContent();
            simulationMainCell.addContent(tablePanel);
        }

        function setLayoutChildTree(childPanel) {
            simulationMainCell.removeAllContent();
            simulationMainCell.addContent(childPanel);
        }
        return simulationLayout;
    }
});