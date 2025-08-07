sap.ui.jsview("problem.base.shopfloor.Activities", {
  getControllerName: function() {
    return "problem.base.shopfloor.Activities";
  },
  createContent: function(oController) {

    var layout = new sap.ui.commons.layout.MatrixLayout({layoutFixed: true,
      width: '1070px'});

    return layout;
  }});