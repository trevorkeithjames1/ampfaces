define(['pipAPI', 'https://cdn.jsdelivr.net/gh/baranan/minno-tasks@0.*/amp/qualtrics/qamp.js'], function(APIConstructor, ampExtension){

	var API = new APIConstructor();
	
	
	return ampExtension({
		primeCats :  [
			{
				nameForFeedback : 'Black people',  //Will be used in the user feedback 
				nameForLogging : 'Black people', //Will be used in the logging
				//An array of all media objects for this category.
				mediaArray : [
				    {image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}, 
					{image : 'Turk1.jpg'}]

			}, 
			{
				nameForFeedback : 'White people',  //Will be used in the user feedback 
				nameForLogging : 'White people', //Will be used in the logging
				//An array of all media objects for this category.
				mediaArray : [
				    {image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}, 
					{image : 'White1.jpg'}]
			}
		],

		examplePrimeStimulus : 
		{
			nameForLogging : 'examplePrime', //Will be used in the logging
			//An array of all media objects for this category.
			mediaArray : [{image : 'ampchair.jpg'}, {image : 'amplamp.jpg'}, {image : 'ampumbrella.jpg'}]
		},

		base_url : {//Where are your images at?
			image : 'https://baranan.github.io/minno-tasks/images/ampImages'
		}
	});
});
