define(['pipAPI', 'https://cdn.jsdelivr.net/gh/baranan/minno-tasks@0.*/amp/qualtrics/qamp.js'], function(APIConstructor, ampExtension){

	var API = new APIConstructor();
	
	
	return ampExtension({
		primeCats :  [
			{
				nameForFeedback : 'Black people',  //Will be used in the user feedback 
				nameForLogging : 'Black people', //Will be used in the logging
				//An array of all media objects for this category.
				mediaArray : [
				    {word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}, 
					{word : 'Turk1'}]

			}, 
			{
				nameForFeedback : 'White people',  //Will be used in the user feedback 
				nameForLogging : 'White people', //Will be used in the logging
				//An array of all media objects for this category.
				mediaArray : [
				    {word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}, 
					{word : 'White1'}]
			}
		],

		examplePrimeStimulus : 
		{
			nameForLogging : 'examplePrime', //Will be used in the logging
			//An array of all media objects for this category.
			mediaArray : [{word : 'Turk1'}, {word : 'Turk1'}, {word : 'White1'}]
		},

		base_url : {//Where are your images at?
			image : 'https://trevorkeithjames1.github.io/ampfaces/'
		}
	});
});
