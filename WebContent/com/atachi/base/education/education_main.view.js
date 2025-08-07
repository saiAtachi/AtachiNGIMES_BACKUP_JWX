sap.ui.jsview("com.atachi.base.education.education_main", {
    getControllerName: function() {
        return "com.atachi.base.education.education_main";
    },
    createContent: function(oController) {
        var educationEntityType = null;
        var educationNodeArray1 = [];
        var educationNodeArray = [];
        educationNodeArray[0] = "DESIGNER";
        educationNodeArray[1] = "CONFIGURATION";
        educationNodeArray[2] = "ANALYTICS";
        educationNodeArray[3] = "ERP";
        educationNodeArray[4] = "SIMULATION";
        educationNodeArray[5] = "SHOP FLOOR";
        // Declaring variables
        var educationTreeCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var educationTreeLayout = new sap.ui.layout.VerticalLayout({
            width: "195px"
        });
        // Main sapuration tree design and initialization
        var educationTree = new sap.ui.commons.Tree({});
        educationTree.setShowHeader(false);
        educationTree.setWidth("190px");
        educationTree.setShowHeaderIcons(true);
        educationTree.setShowHorizontalScrollbar(false);
        educationTree.destroyNodes();
        var educationTreePanel = new sap.ui.commons.Panel();
        educationTreePanel.setTitle(new sap.ui.core.Title({
            text: "Education Objects"
        }));
        var entityTypeList = educationNodeArray;
        if (entityTypeList != null && entityTypeList.length > 0) {
            for (var index = 0; entityTypeList.length > index; index++) {
                var node = new sap.ui.commons.TreeNode({
                    text: entityTypeList[index],
                    expanded: true,
                    selected: exploreNodeView
                });
                var educationModelValue = "baseeducationModel" + entityTypeList[index] + ">/educationRows";
                var educationNameValue = "baseeducationModel" + entityTypeList[index] + ">WorkInstructionName";
                console.log("educationModelValue" + educationModelValue);
                //alert("After getting the values");
                console.log("alert is not working");
                var childNodesTemplate = new sap.ui.commons.TreeNode({
                    selected: childNodeView
                });
                childNodesTemplate.bindProperty("text", educationNameValue);
                childNodesTemplate.setExpanded(false);
                node.bindAggregation("nodes", educationModelValue, childNodesTemplate);
                educationTree.addNode(node);
                console.log("node", node);
                educationNodeArray1[educationNodeArray1.length] = node;
                educationTree.collapseAll();
                educationTreeLayout.addContent(educationTree);
                educationTreePanel.addContent(educationTreeLayout);
                educationTreePanel.setHeight("500px");
                educationTreeCell.addContent(educationTreePanel);
            }
        }

        function collapseOtherNodes(excludeNode) {
            for (var nodeIndex = 0; nodeIndex < educationNodeArray1.length; nodeIndex++) {
                if (educationNodeArray1[nodeIndex].getText() != excludeNode) {
                    educationNodeArray1[nodeIndex].destroyNodes();
                } else {
                    educationNodeArray1[nodeIndex].expand();
                }
            }
        }

        function childNodeView(oControlEvent) {
            console.log("educationKeyGlobal-child" + educationKeyGlobal);
            educationKeyGlobal = oControlEvent.getSource().getText();
            var panelObj = createPanelAndView(educationEntityType + " Add or Remove ", "com.atachi.base.education.education_modification");
            setLayoutChildTree(panelObj);
            collapseOtherNodes(educationEntityType);
        }

        function exploreNodeView(oControlEvent) {
            educationKeyGlobal = oControlEvent.getSource().getText();
            console.log("educationKeyGlobal-Explore" + educationKeyGlobal);
            educationEntityType = educationKeyGlobal;
            var viewData1 = {}; 
            viewData1.EntityName = "WorkInstruction";
            viewData1.Condition = [{
                ColumnName: "WorkInstructionType",
                Value: educationKeyGlobal
            }, ];
            viewData1.Projection = {
                WorkInstructionName: true,
                FileType: true
            };
            viewData1.OrderBy = [{
                ColumnName: "WorkInstructionName",
                Desc: false
            }];
            viewData1.schemaName = schemaPackName;
            viewData1.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/education/SelectDistinctByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData1),
                dataType: "json",
                success: function(finalvalue) {
                    var baseeducationModel = new sap.ui.model.json.JSONModel();
                    baseeducationModel.setData({
                        educationRows: finalvalue
                    });
                    var educationmodelValue = "baseeducationModel" + educationKeyGlobal;
                    console.log("modelValue" + educationmodelValue);
                    sap.ui.getCore().setModel(baseeducationModel, educationmodelValue);
                    if (finalvalue.length > 0) {
                        console.log("education", educationKeyGlobal);
                        var panelObj = createPanelAndView(educationKeyGlobal + " Explore ", "com.atachi.base.education.education_explore");
                        setLayoutRootTree(panelObj);
                        collapseOtherNodes(educationKeyGlobal);
                    }
                    console.log("Return from exploreNodeView funtion");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	console.log(JSON.stringify(response.responseText));
                    else console.log("Invalid Service Name");
                },
            });
        }
        var educationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1300px',
            columns: 3,
            widths: ['250px', '1100px']
        });
        educationTreeCell.setRowSpan(5);
        educationTreeCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        var educationMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
        educationMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        educationLayout.createRow(educationTreeCell, educationMainCell);

        function setLayoutRootTree(tablePanel) {
            educationMainCell.removeAllContent();
            educationMainCell.addContent(tablePanel);
        }

        function setLayoutChildTree(childPanel) {
            educationMainCell.removeAllContent();
            educationMainCell.addContent(childPanel);
        }
        return educationLayout;
    }
});

function createPanelAndView(panelDesc, viewName) {
    var panel = new sap.ui.commons.Panel();
    panel.setTitle(new sap.ui.core.Title({
        text: panelDesc
    }));
    var view = sap.ui.view({
        viewName: viewName,
        type: sap.ui.core.mvc.ViewType.JS
    });
    panel.removeAllContent();
    panel.addContent(view);
    return panel;
}