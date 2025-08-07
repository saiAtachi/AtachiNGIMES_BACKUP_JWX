sap.ui.jsview("problem.problem_main", {
    getControllerName: function() {
        return "problem.problem_main";
    },
    createContent: function(oController) {
        var educationEntityType = null;
        var educationNodeArray1 = [];
        var educationNodeArray 	= [];
        educationNodeArray[0] 	= "New Problem";
        educationNodeArray[1] 	= "Ticket Summary";
        educationNodeArray[2] 	= "Investigation";
        educationNodeArray[3] 	= "Root Cause Analysis";
      
        var educationTreeCell 	= new sap.ui.commons.layout.MatrixLayoutCell();
        var educationTreeLayout = new sap.ui.layout.VerticalLayout({
            width: "195px"
        });
        var educationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1300px',
            columns: 3,
            widths: ['250px', '1100px']
        });
        var educationTree = new sap.ui.commons.Tree({});
        educationTree.setShowHeader(false);
        educationTree.setWidth("190px");
        educationTree.setShowHeaderIcons(true);
        educationTree.setShowHorizontalScrollbar(false);
        educationTree.destroyNodes();
        var educationTreePanel = new sap.ui.commons.Panel();
        educationTreePanel.setTitle(new sap.ui.core.Title({
            text: "Objects"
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
                educationTreePanel.setHeight("650px");
                educationTreeCell.addContent(educationTreePanel);
            }
        }

        function collapseOtherNodes(excludeNode) {
            console.log('educationNodeArray1', educationNodeArray1);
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
            var panelObj = createPanelAndView(" Problem Details ", "problem.Home");
            setLayoutChildTree(panelObj);
        }

        function exploreNodeView(oControlEvent) {
          
            educationKeyGlobal = oControlEvent.getSource().getText();
            console.log("educationKeyGlobal-Explore" + educationKeyGlobal);
            educationEntityType = educationKeyGlobal;
     
            var panelObj = null;
            if (educationKeyGlobal != null && educationKeyGlobal != undefined && educationKeyGlobal != '' && educationKeyGlobal == 'Ticket Summary') {
                panelObj = createPanelAndView("", "problem.Home");
                setLayoutRootTree(panelObj);
            } else if (educationKeyGlobal != null && educationKeyGlobal != undefined && educationKeyGlobal != '' && educationKeyGlobal == 'Investigation') {
                panelObj = createPanelAndView("", "problem.investigation_modification");
                panelObj.setText("Investigation");
                setLayoutRootTree(panelObj);
            } else if (educationKeyGlobal != null && educationKeyGlobal != undefined && educationKeyGlobal != '' && educationKeyGlobal == 'Root Cause Analysis') {
                panelObj = createPanelAndView("", "problem.RCAnalysis_modification");
                panelObj.setText("Root Cause Analysis");
                setLayoutRootTree(panelObj);
            } else {
                panelObj = createPanelAndView("", "problem.problem");
                panelObj.setText("New Problem");
                setLayoutRootTree(panelObj);
            }
            collapseOtherNodes(educationKeyGlobal);
    
        }
        educationTreeCell.setRowSpan(5);
        educationTreeCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        var educationMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
        educationMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        educationLayout.createRow(educationTreeCell, educationMainCell);

        function setLayoutRootTree(tablePanel) {
            educationMainCell.removeAllContent();
            tablePanel.setHeight("650px");
            educationMainCell.addContent(tablePanel);
        }

        function setLayoutChildTree(childPanel) {
            educationMainCell.removeAllContent();
            educationMainCell.addContent(childPanel);
        }
        initialAppUserView();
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

function initialAppUserView() {
   
    panelObj = createPanelAndView("Ticket Summary", "problem.Home");
    panelObj = createPanelAndView("Investigation", "problem.investigation_modification");
}

function setLayoutExplore(tablePanel) {
    educationLayout.removeAllRows();
    educationMainCell.removeAllContent();
    educationMainCell.addContent(tablePanel);
    educationLayout.createRow(educationTreeCell, educationMainCell);
    
}