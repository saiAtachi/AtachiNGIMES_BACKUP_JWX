
var sapEntityType=null;
sap.ui.jsview("com.atachi.base.sap.sap_main", {
  getControllerName: function() {
    return "com.atachi.base.sap.sap_main";
  },

  createContent: function(oController) {
   
    // Declaring variables
    var sapTreeCell = new sap.ui.commons.layout.MatrixLayoutCell();
    var sapTreeLayout = new sap.ui.layout.VerticalLayout({width: "195px"});

    // Main sapuration tree design and initialization
    var sapTree = new sap.ui.commons.Tree({

    });
    sapTree.setShowHeader(false);
    sapTree.setWidth("190px");
    sapTree.setShowHeaderIcons(true);
    sapTree.setShowHorizontalScrollbar(false);
    sapTree.destroyNodes();
    /*var childNodesTemplate = new sap.ui.commons.TreeNode(
            {selected: childNodeView});

    childNodesTemplate
            .bindProperty("text", "baseSapModel>SapurationName");
    childNodesTemplate.setExpanded(false);*/
    
    var sapTreePanel = new sap.ui.commons.Panel();
    sapTreePanel.setTitle(new sap.ui.core.Title(
            {text: "Sap Objects"}));

    var sapNodeArray = [];
    
    var viewData1 = {};//,ContextId:{ContextId:true,EmployeeName:true}
	  	viewData1.EntityName 	= "SapAttributes";
	  	viewData1.Projection 	={EntityType:true};
	  	viewData1.schemaName 	= schemaPackName;
	  	viewData1.cdsName 		= cdsName;
		$.ajax({
			type : "POST",
			url : "/"+schemaPackName+"/xsds/configuration/SelectDistinctByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData1),
			dataType : "json",
			/*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/success : function(finalvalue) {
			     var entityTypeList = finalvalue;
			      if (entityTypeList != null && entityTypeList.length > 0) {

			        for (var index = 0; entityTypeList.length > index; index++) {

			          var node = new sap.ui.commons.TreeNode({
			            text: entityTypeList[index].EntityType, expanded: true,
			            selected: exploreNodeView});
			          var sapModelValue="baseSapModel"+entityTypeList[index].EntityType+">/sapRows";
			          var sapNameValue="baseSapModel"+entityTypeList[index].EntityType+">AttributeName";
			          
			          console.log("sapModelValue"+sapModelValue);
			          var childNodesTemplate = new sap.ui.commons.TreeNode(
			                  {selected: childNodeView});

			          childNodesTemplate.bindProperty("text", sapNameValue);
			          childNodesTemplate.setExpanded(false);
			          node.bindAggregation("nodes", sapModelValue,childNodesTemplate);
			          
			          sapTree.addNode(node);
			          sapNodeArray[sapNodeArray.length]=node;			         
			          sapTree.collapseAll();
			          sapTreeLayout.addContent(sapTree);
			          
			          sapTreePanel.addContent(sapTreeLayout);
			          sapTreePanel.setHeight("500px");
			          sapTreeCell.addContent(sapTreePanel);
			        }

			      }
				
			 },error : function(response) {
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						console.log(JSON.stringify(response.responseText));
					else
						console.log("Invalid Service Name");
				},    
			});

  /*  $.get(capaService + "/getDistinctSapEntityType", function(data) {
     console.log("Entity Type",data);
      var entityTypeList = data.d.results;
      if (entityTypeList != null && entityTypeList.length > 0) {

        for (var index = 0; entityTypeList.length > index; index++) {

          var node = new sap.ui.commons.TreeNode({
            text: entityTypeList[index].EntityType, expanded: true,
            selected: exploreNodeView});
          var sapModelValue="baseSapModel"+entityTypeList[index].EntityType+">/sapRows";
          var sapNameValue="baseSapModel"+entityTypeList[index].EntityType+">AttributeName";
          
          console.log("sapModelValue"+sapModelValue);
          
          var childNodesTemplate = new sap.ui.commons.TreeNode(
                  {selected: childNodeView});

          childNodesTemplate
                  .bindProperty("text", sapNameValue);
          childNodesTemplate.setExpanded(false);
          
          
          node.bindAggregation("nodes", sapModelValue,
                  childNodesTemplate);
          
          sapTree.addNode(node);
          sapNodeArray[sapNodeArray.length]=node;
         
          sapTree.collapseAll();
          sapTreeLayout.addContent(sapTree);
          
          sapTreePanel.addContent(sapTreeLayout);
          sapTreePanel.setHeight("500px");
          sapTreeCell.addContent(sapTreePanel);
        }

      }

    }, "json");*/

   

    // Tree Node End Point

    

    

    function collapseOtherNodes(excludeNode) {
      
      for (var nodeIndex = 0; nodeIndex < sapNodeArray.length; nodeIndex++) {
        
        if (sapNodeArray[nodeIndex].getText() != excludeNode) {
          sapNodeArray[nodeIndex].destroyNodes();
        } else {
          sapNodeArray[nodeIndex].expand();
        }
      }
    }

    function childNodeView(oControlEvent) {
      console.log("sapKeyGlobal-child"+sapKeyGlobal);
      sapKeyGlobal = oControlEvent.getSource().getText();
      
      var panelObj = createPanelAndView(sapEntityType + " Add or Remove ",
              "com.atachi.base.sap.sap_modification");
      setLayoutChildTree(panelObj);
      collapseOtherNodes(sapEntityType);

    }

    function exploreNodeView(oControlEvent) {

      sapKeyGlobal = oControlEvent.getSource().getText();
      console.log("sapKeyGlobal-Explore"+sapKeyGlobal);
      sapEntityType=sapKeyGlobal;
      
      var viewData1 = {};//,ContextId:{ContextId:true,EmployeeName:true}
	  	viewData1.EntityName = "SapAttributes";
	  	viewData1.Condition = [{ColumnName : "EntityType",Value :sapEntityType}];
	  	viewData1.Projection = {AttributeName:true};
	  	viewData1.schemaName 	= schemaPackName;
	  	viewData1.cdsName 		= cdsName;
		$.ajax({
			type : "POST",
			url : "/"+schemaPackName+"/xsds/configuration/SelectDistinctByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData1),
			dataType : "json",
			/*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/success : function(finalvalue) 
			{
				   var baseSapModel = new sap.ui.model.json.JSONModel();
	                baseSapModel.setData({sapRows: finalvalue});
	                var modelValue="baseSapModel"+sapKeyGlobal;
	                console.log("modelValue"+modelValue);
	                sap.ui.getCore().setModel(baseSapModel, modelValue);	                
	                if (finalvalue.length > 0) 
	                {
	                  console.log("sap",sapKeyGlobal);
	                  var panelObj = createPanelAndView(sapKeyGlobal+ " Explore ","com.atachi.base.sap.sap_explore");
	                  setLayoutRootTree(panelObj);
	                  collapseOtherNodes(sapKeyGlobal);
	                }
				
			 },error : function(response) {
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						console.log(JSON.stringify(response.responseText));
					else
						console.log("Invalid Service Name");
				},    
			});

      
   /*   $.get(capaService + "/getCombinedSapName(entityTypeParam='"+sapEntityType+"')",
              function(data) {
                var baseSapModel = new sap.ui.model.json.JSONModel();
                baseSapModel.setData({sapRows: data.d.results});
                var modelValue="baseSapModel"+sapKeyGlobal;
                console.log("modelValue"+modelValue);
                sap.ui.getCore().setModel(baseSapModel, modelValue);
                
                if (data.d.results != null && data.d.results.length > 0) {

                  var panelObj = createPanelAndView(sapKeyGlobal
                          + " Explore ",
                          "com.atachi.base.sap.sap_explore");
                  setLayoutRootTree(panelObj);
                  collapseOtherNodes(sapKeyGlobal);
                } else {

                 
                  
                  var panelObj = createPanelAndView(sapEntityType + " Add or Remove ",
                          "com.atachi.base.sap.sap_modification");
                  setLayoutChildTree(panelObj);
                  collapseOtherNodes(sapEntityType);
                }
              }, "json");*/

    }

    var sapLayout = new sap.ui.commons.layout.MatrixLayout({
      layoutFixed: true, width: '1300px', columns: 3,
      widths: ['200px', '1100px']});

    sapTreeCell.setRowSpan(5);
    sapTreeCell.setVAlign(sap.ui.commons.layout.VAlign.Top);

    var sapMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
    sapMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);

    sapLayout.createRow(sapTreeCell, sapMainCell);

    function setLayoutRootTree(tablePanel) {
      sapMainCell.removeAllContent();
      sapMainCell.addContent(tablePanel);

    }

    function setLayoutChildTree(childPanel) {
      sapMainCell.removeAllContent();
      sapMainCell.addContent(childPanel);
    }

    return sapLayout;

  }});
function createPanelAndView(panelDesc, viewName) {
  var panel = new sap.ui.commons.Panel();
  panel.setTitle(new sap.ui.core.Title({text: panelDesc}));
  var view = sap.ui.view({

  viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
  panel.removeAllContent();
  panel.addContent(view);
  return panel;
}
