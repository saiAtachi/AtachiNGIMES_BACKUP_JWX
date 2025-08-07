function getCombinedKey(data, combineId) {
    var resultArray 	= [];
    var result 			= "";
    for (var index = 0; index < data.length; index++) {
        result 			= "";
        for (var key in data[index]) {
            if (result === "") result = result + data[index][key];
            else result = result + ".." + data[index][key];
        }
        var data1 			= {};
        data1[combineId] 	= result;
        resultArray[index] 	= data1;
    }
    return resultArray;
}
Array.prototype.getDistinct = function() {
    var n 	= {},
        r 	= [];
    for (var i = 0; i < this.length; i++) {
        if (!n[this[i].EntityType]) {
            n[this[i].EntityType] = true;
            r.push(this[i]);
        }
    }
    return r;
};
var configEntityType 	= null;
var configEntityName 	= null;
sap.ui.jsview("com.atachi.base.config.config_main", {
    getControllerName: function() {
        return "com.atachi.base.config.config_main";
    },
    createContent: function(oController) {
        var configTreeCell 		= new sap.ui.commons.layout.MatrixLayoutCell();
        var configTreeLayout 	= new sap.ui.layout.VerticalLayout({
            width: "190px"
        });
        var configTree = new sap.ui.commons.Tree({});
        configTree.setShowHeader(false);
        configTree.setWidth("185px");
        configTree.setShowHeaderIcons(true);
        configTree.setShowHorizontalScrollbar(false);
        configTree.destroyNodes();
        var configTreePanel = new sap.ui.commons.Panel();
        configTreePanel.setTitle(new sap.ui.core.Title({
            text: "Configuration Objects"
        }));
        var configNodeArray 			= [];
        var oAttributeMapData 			= {};
        oAttributeMapData.EntityName 	= "ConfigurationAttributes";
        oAttributeMapData.Condition 	= [];
        oAttributeMapData.Projection 	= {
            EntityType	: true
        };
        oAttributeMapData.OrderBy = [{
            ColumnName	: "EntityType",
            Desc	: false
        }];
        oAttributeMapData.schemaName 	= schemaPackName;
        oAttributeMapData.cdsName 		= cdsName;
        $.ajax({
            type			: "POST",
            url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
            contentType		: "application/json",
            data			: JSON.stringify(oAttributeMapData),
            dataType		: "json",
            success			: function(data) {
                var entityTypeList = data;
                if (entityTypeList != null && entityTypeList.length > 0) {
                    for (var index = 0; entityTypeList.length > index; index++) {
                        var node = new sap.ui.commons.TreeNode({
                            text		: entityTypeList[index].EntityType,
                            expanded	: true,
                            selected	: exploreNodeView
                        });
                        var configModelValue = "baseConfigModel" + entityTypeList[index].EntityType + ">/configRows";
                        var configNameValue = "baseConfigModel" + entityTypeList[index].EntityType + ">ConfigName";
                        console.log("configModelValue" + configModelValue);
                        var childNodesTemplate = new sap.ui.commons.TreeNode({
                            selected: childNodeView
                        });
                        childNodesTemplate.bindProperty("text", configNameValue);
                        childNodesTemplate.setExpanded(false);
                        node.bindAggregation("nodes", configModelValue, childNodesTemplate);
                        configTree.addNode(node);
                        configNodeArray[configNodeArray.length] = node;
                        configTree.collapseAll();
                        configTreeLayout.addContent(configTree);
                        configTreePanel.addContent(configTreeLayout);
                        configTreePanel.setHeight("464px");
                        configTreeCell.addContent(configTreePanel);
                    }
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        
        function collapseOtherNodes(excludeNode) {
            for (var nodeIndex = 0; nodeIndex < configNodeArray.length; nodeIndex++) {
                if (configNodeArray[nodeIndex].getText() != excludeNode) {
                    configNodeArray[nodeIndex].destroyNodes();
                } else {
                    configNodeArray[nodeIndex].expand();
                }
            }
        }

        function childNodeView(oControlEvent) {
            console.log("configKeyGlobal-child" + configKeyGlobal);
            configKeyGlobal = oControlEvent.getSource().getText();
            var panelObj = createPanelAndView(configEntityType + " Add or Remove ", "com.atachi.base.config.config_modification");
            setLayoutChildTree(panelObj);
            collapseOtherNodes(configEntityType);
        }

        function exploreNodeView(oControlEvent) {
            configKeyGlobal 			= oControlEvent.getSource().getText();
            console.log("configKeyGlobal-Explore" + configKeyGlobal);
            configEntityType	 		= configKeyGlobal;
            var viewData 				= {};
            viewData.EntityName			= "ConfigurationValues";
            viewData.Condition 			= [{
                ColumnName	: "ConfigurationAttribute.EntityType",
                Value		: configEntityType
            }, ];
            viewData.Projection 		= {
                EntityName			: true,
                ConfigurationName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "EntityName",
                Desc		: false
            }, {
                ColumnName	: "ConfigurationName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                success			: function(data) {
                    var combinedData 		= getCombinedKey(data, "ConfigName");
                    var baseConfigModel 	= new sap.ui.model.json.JSONModel();
                    baseConfigModel.setData({
                        configRows	: combinedData
                    });
                    var modelValue = "baseConfigModel" + configKeyGlobal;
                    sap.ui.getCore().setModel(baseConfigModel, modelValue);
                    if (combinedData != null && combinedData.length > 0) {
                        var panelObj = createPanelAndView(configKeyGlobal + " Explore ", "com.atachi.base.config.config_explore");
                        setLayoutRootTree(panelObj);
                        collapseOtherNodes(configKeyGlobal);
                    } else {
                        var panelObj = createPanelAndView(configEntityType + " Add or Remove ", "com.atachi.base.config.config_modification");
                        setLayoutChildTree(panelObj);
                        collapseOtherNodes(configEntityType);
                    }
                },
                error		: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var configLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed	: true,
            width		: '1315px',
            columns		: 2,
            widths		: ['200px', '1115px']
        });
        configTreeCell.setRowSpan(5);
        configTreeCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        var configMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
        configMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        
        configmenuView = sap.ui.view({
            viewName	: "com.atachi.base.config.config_menu",
            type		: sap.ui.core.mvc.ViewType.JS
        });
        configmenuCell = new sap.ui.commons.layout.MatrixLayoutCell();
        configmenuCell.addContent(configmainMenuBar);
        configmenuCell.setColSpan(2);
        configLayout.createRow(configmenuCell);
        configLayout.createRow(configTreeCell, configMainCell);

        function setLayoutRootTree(tablePanel) {
            configMainCell.removeAllContent();
            configMainCell.addContent(tablePanel);
        }

        function setLayoutChildTree(childPanel) {
            configMainCell.removeAllContent();
            configMainCell.addContent(childPanel);
        }
        return configLayout;
    }
});

function createPanelAndView(panelDesc, viewName) {
    var panel = new sap.ui.commons.Panel();
    panel.setTitle(new sap.ui.core.Title({
        text	: panelDesc
    }));
    var view = sap.ui.view({
        viewName	: viewName,
        type		: sap.ui.core.mvc.ViewType.JS
    });
    panel.removeAllContent();
    panel.addContent(view);
    return panel;
}